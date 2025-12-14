#!/usr/bin/env node

/**
 * Environment Variable Validation Script
 * 
 * Validates that all required environment variables are present and properly formatted
 * for Vercel deployment.
 */

const requiredEnvVars = {
  // Supabase - Required
  NEXT_PUBLIC_SUPABASE_URL: {
    required: true,
    validate: (value) => {
      try {
        const url = new URL(value)
        return url.protocol === 'https:' || url.protocol === 'http:'
      } catch {
        return false
      }
    },
    errorMessage: 'Must be a valid URL (e.g., https://your-project.supabase.co)',
  },
  NEXT_PUBLIC_SUPABASE_ANON_KEY: {
    required: true,
    validate: (value) => value && value.length > 0,
    errorMessage: 'Must be a non-empty string',
  },
  // Sanity - Required
  NEXT_PUBLIC_SANITY_PROJECT_ID: {
    required: true,
    validate: (value) => value && value.length > 0,
    errorMessage: 'Must be a non-empty string',
  },
  NEXT_PUBLIC_SANITY_DATASET: {
    required: true,
    validate: (value) => value && value.length > 0,
    errorMessage: 'Must be a non-empty string (e.g., "production")',
  },
}

const optionalEnvVars = {
  NEXT_PUBLIC_SANITY_API_VERSION: {
    validate: (value) => {
      if (!value) return true // Optional
      // Should be in format YYYY-MM-DD
      return /^\d{4}-\d{2}-\d{2}$/.test(value)
    },
    errorMessage: 'Must be in format YYYY-MM-DD (e.g., 2024-07-25)',
    defaultValue: '2024-07-25',
  },
  NEXT_PUBLIC_APP_URL: {
    validate: (value) => {
      if (!value) return true // Optional
      try {
        const url = new URL(value)
        return url.protocol === 'https:' || url.protocol === 'http:'
      } catch {
        return false
      }
    },
    errorMessage: 'Must be a valid URL (e.g., https://yourdomain.com)',
    warning: 'Recommended for production to ensure correct callback URLs',
  },
  NEXT_PUBLIC_AMARA_STAFF_EMAIL_DOMAIN: {
    validate: (value) => {
      if (!value) return true // Optional
      // Should be a valid domain (basic check)
      return /^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\.[a-zA-Z]{2,}$/.test(value)
    },
    errorMessage: 'Must be a valid domain (e.g., amara-arabia.ae)',
  },
  NODE_ENV: {
    validate: (value) => {
      if (!value) return true // Optional, defaults to 'development'
      return ['development', 'production', 'test'].includes(value)
    },
    errorMessage: 'Must be one of: development, production, test',
  },
}

let errors = []
let warnings = []

function validateEnvVar(name, config) {
  const value = process.env[name]

  if (config.required && !value) {
    errors.push(`❌ ${name}: Missing (required)`)
    return false
  }

  if (value && config.validate && !config.validate(value)) {
    errors.push(`❌ ${name}: Invalid format - ${config.errorMessage}`)
    return false
  }

  if (!value && config.warning) {
    warnings.push(`⚠️  ${name}: ${config.warning}`)
  }

  if (value) {
    console.log(`✅ ${name}: Present`)
  } else if (config.defaultValue) {
    console.log(`ℹ️  ${name}: Not set (will use default: ${config.defaultValue})`)
  }

  return true
}

function main() {
  console.log('\n🔍 Validating Environment Variables...\n')

  // Validate required variables
  console.log('Required Variables:')
  console.log('─'.repeat(50))
  Object.entries(requiredEnvVars).forEach(([name, config]) => {
    validateEnvVar(name, config)
  })

  // Validate optional variables
  console.log('\nOptional Variables:')
  console.log('─'.repeat(50))
  Object.entries(optionalEnvVars).forEach(([name, config]) => {
    validateEnvVar(name, config)
  })

  // Print summary
  console.log('\n' + '='.repeat(50))
  if (warnings.length > 0) {
    console.log('\n⚠️  Warnings:')
    warnings.forEach((warning) => console.log(`   ${warning}`))
  }

  if (errors.length > 0) {
    console.log('\n❌ Validation Failed:')
    errors.forEach((error) => console.log(`   ${error}`))
    console.log('\n💡 Tip: Set environment variables in Vercel dashboard:')
    console.log('   Settings → Environment Variables')
    process.exit(1)
  } else {
    console.log('\n✅ All environment variables are valid!')
    if (warnings.length === 0) {
      console.log('   No warnings.')
    }
  }
  console.log('')
}

// Check if running in CI mode
const isCI = process.argv.includes('--ci')

if (isCI) {
  // In CI, suppress some output and exit with code
  const originalLog = console.log
  console.log = () => {} // Suppress output in CI
  main()
  console.log = originalLog
} else {
  main()
}

