import { Button } from "@/components/ui/button"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const columns = [

  /* NAME */
  {
    accessorKey: "name",
    header: "Name",
    size:400,
  },
{
    accessorKey: "description",
    header: "Description",
    size:400,
  },

  /* EMAIL */
  {
    accessorKey: "price",
    header: "Price",
    size:100,
  },

  /* STATUS */
  {
    accessorKey: "status",
    header: "Status",
    size:100,
  },

  /* ACTIONS */
  {
    id: "actions",
     header: "Action",
     size:300,
    cell: ({ row }) => {
      const payment = row.original

      return (
        <DropdownMenu>

          <DropdownMenuTrigger asChild>

            <Button
              variant="ghost"
              className="h-8 w-8 p-0"
            >
              ⋮
            </Button>

          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">

            <DropdownMenuLabel>
              Actions
            </DropdownMenuLabel>

            <DropdownMenuItem
              onClick={() =>
                navigator.clipboard.writeText(payment.id)
              }
            >
              Copy payment ID
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem>
              View customer
            </DropdownMenuItem>

            <DropdownMenuItem>
              View payment details
            </DropdownMenuItem>

          </DropdownMenuContent>

        </DropdownMenu>
      )
    },
  },
]