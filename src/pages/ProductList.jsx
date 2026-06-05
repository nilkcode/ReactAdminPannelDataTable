import { getProductList } from '@/api/productListApi'
import DataTable from '@/componets/DataTable'
import React, { useEffect, useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import AddProduct from './AddProduct'

const ProductList = () => {

    const [productList, setProductList] = useState([]);
         const [open, set_open] = useState(false); // 👈 your style (underscore_case)
    

    useEffect(() =>{
       fetchProductList()
    },[])

    const fetchProductList = async () => {
         try {
            const response = await getProductList();

            if(response.status) {
                setProductList(response.data.data)
            }
            
         }catch(error) {
             console.log(error)
         }

    }

   
   
    console.log(productList)
  
  return (
    <>
       <div className='px-2 '>
        <div className='bg-slate-200 flex p-2 justify-between items-center'>
            <h4>Product List</h4>
            <div>
                <Button onClick={() => set_open(true)}
                    className="bg-blue-500 rounded-xl"

                >
                    Add New Product
                </Button>
            </div>
        </div>
        <DataTable columns={dataColumns} data={productList}  enable_pagination={true} page_size={15}   maxHeightTable='300px'/>
        </div>

        <Dialog open={open} onOpenChange={set_open}  >
              
                <DialogContent showCloseButton={false} className="max-w-2xl!">
                    <AddProduct/>
                </DialogContent>
            </Dialog>
    </>
  )
}

export default ProductList


export const dataColumns = [
    /* NAME */
    {
        accessorKey: "name",
        header: "Name",
        size: 300,
    },
    {
        accessorKey: "type",
        header: "Type",
        size: 200,
    },

    {
        accessorKey: "quantity",
        header: "Quantity",
        size: 100,
    },
     {
        accessorKey: "price",
        header: "Price",
        size: 100,
    },
    {
        accessorKey: "created_at",
        header: "Created Date",
        cell: ({ row }) => {
            const value = row.getValue("created_at");
            return value
                ? format(new Date(value), "dd MMM yyyy")
                : "-";
        },
    },
     {
        accessorKey: "action",
        header: "Action",
         size:100,
          cell: ({ row }) => (
      <>
        <Button
          className="bg-blue-500 rounded-xl"
          
        >
          Edit
        </Button>

        <Button
          className="bg-red-500 rounded-xl"
        
        >
          Delete
        </Button>
      </>
    ),
    },
]
