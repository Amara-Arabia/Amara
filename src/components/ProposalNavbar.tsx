import { Link } from './link'
import { Logo } from './logo'
import { PlusGrid, PlusGridItem, PlusGridRow } from './plus-grid'

export function ProposalNavbar() {
  return (
    <header className="pt-12 sm:pt-16">
      <PlusGrid>
        <PlusGridRow className="relative flex justify-between">
          <PlusGridItem className="py-3">
            <Link href="/" title="Amara - Home">
              <Logo className="h-24 w-auto" showLabel={false} />
            </Link>
          </PlusGridItem>
        </PlusGridRow>
      </PlusGrid>
    </header>
  )
}

