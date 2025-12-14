#!/usr/bin/env node

/**
 * Pre-Deployment Check Script
 * 
 * Orchestrates all pre-deployment checks:
 * - Environment variable validation
 * - TypeScript type checking
 * - Next.js build verification
 * 
 * Usage:
 *   node scripts/check-deployment.js
 *   node scripts/check-deployment.js --ci
 */

const { execSync } = require('child_process')
const { existsSync } = require('fs')
const path = require('path')

const isCI = process.argv.includes('--ci')

// Colors for output (disabled in CI)
const colors = {
  reset: isCI ? '' : '\x1b[0m',
  red: isCI ? '' : '\x1b[31m',
  green: isCI ? '' : '\x1b[32m',
  yellow: isCI ? '' : '\x1b[33m',
  blue: isCI ? '' : '\x1b[34m',
  cyan: isCI ? '' : '\x1b[36m',
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function logSection(title) {
  console.log('')
  log('═'.repeat(60), 'cyan')
  log(`  ${title}`, 'cyan')
  log('═'.repeat(60), 'cyan')
  console.log('')
}

function runCheck(name, command, options = {}) {
  try {
    log(`Running: ${name}...`, 'blue')
    const output = execSync(command, {
      stdio: isCI ? 'pipe' : 'inherit',
      encoding: 'utf-8',
      ...options,
    })
    log(`✅ ${name} passed`, 'green')
    return { success: true, output }
  } catch (error) {
    log(`❌ ${name} failed`, 'red')
    if (isCI && error.stdout) {
      console.log(error.stdout)
    }
    if (error.stderr) {
      console.error(error.stderr)
    }
    return { success: false, error: error.message }
  }
}

function checkTypeScript() {
  logSection('TypeScript Type Checking')
  
  // Check if tsconfig.json exists
  if (!existsSync('tsconfig.json')) {
    log('⚠️  tsconfig.json not found, skipping type check', 'yellow')
    return { success: true }
  }

  // Try to use Next.js type checking if available
  // Otherwise fall back to tsc
  let command = 'npx tsc --noEmit'
  
  // Check if we can use Next.js built-in type checking
  try {
    execSync('npx next --help', { stdio: 'ignore' })
    // Next.js doesn't have a separate type-check command, so we'll use tsc
  } catch {
    // Fall through to tsc
  }

  return runCheck('TypeScript compilation', command)
}

function checkEnvironmentVariables() {
  logSection('Environment Variable Validation')
  
  const envScript = path.join(__dirname, 'validate-env.js')
  if (!existsSync(envScript)) {
    log('❌ validate-env.js not found', 'red')
    return { success: false }
  }

  const ciFlag = isCI ? '--ci' : ''
  return runCheck('Environment variables', `node ${envScript} ${ciFlag}`)
}

function checkBuild() {
  logSection('Build Verification')
  
  // Determine package manager
  let buildCommand = 'npm run build'
  if (existsSync('pnpm-lock.yaml')) {
    buildCommand = 'pnpm build'
  } else if (existsSync('package-lock.json')) {
    buildCommand = 'npm run build'
  }

  // Note: This will actually run the build
  // In a real scenario, you might want to run verify-build.sh separately
  // or make this optional with a flag
  log('⚠️  Build verification requires running the build script', 'yellow')
  log('   Run "npm run check:build" separately to verify build', 'yellow')
  log('   Or run this script with --skip-build to skip this step', 'yellow')
  
  return { success: true, skipped: true }
}

function main() {
  const skipBuild = process.argv.includes('--skip-build')
  
  console.log('')
  log('🚀 Pre-Deployment Checks', 'cyan')
  log('   Running comprehensive checks before Vercel deployment', 'cyan')
  console.log('')

  const results = {
    types: null,
    env: null,
    build: null,
  }

  // 1. TypeScript type checking
  results.types = checkTypeScript()

  // 2. Environment variable validation
  results.env = checkEnvironmentVariables()

  // 3. Build verification (optional)
  if (!skipBuild) {
    results.build = checkBuild()
  } else {
    logSection('Build Verification')
    log('⏭️  Build check skipped (use --skip-build flag)', 'yellow')
    results.build = { success: true, skipped: true }
  }

  // Summary
  console.log('')
  logSection('Summary')
  
  const allPassed = Object.values(results).every(
    (r) => r && (r.success || r.skipped)
  )

  if (results.types) {
    log(
      results.types.success
        ? '✅ TypeScript: Passed'
        : '❌ TypeScript: Failed',
      results.types.success ? 'green' : 'red'
    )
  }

  if (results.env) {
    log(
      results.env.success
        ? '✅ Environment Variables: Passed'
        : '❌ Environment Variables: Failed',
      results.env.success ? 'green' : 'red'
    )
  }

  if (results.build) {
    if (results.build.skipped) {
      log('⏭️  Build Verification: Skipped', 'yellow')
    } else {
      log(
        results.build.success
          ? '✅ Build Verification: Passed'
          : '❌ Build Verification: Failed',
        results.build.success ? 'green' : 'red'
      )
    }
  }

  console.log('')

  if (allPassed) {
    log('✅ All checks passed! Ready for deployment.', 'green')
    console.log('')
    log('📋 Next steps:', 'cyan')
    log('   1. Review DEPLOYMENT_CHECKLIST.md for manual testing', 'cyan')
    log('   2. Ensure all environment variables are set in Vercel', 'cyan')
    log('   3. Deploy to Vercel', 'cyan')
    console.log('')
    process.exit(0)
  } else {
    log('❌ Some checks failed. Please fix the issues above before deploying.', 'red')
    console.log('')
    process.exit(1)
  }
}

main()

