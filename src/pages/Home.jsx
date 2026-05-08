import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { columns } from '@/componets/DataColums';
import DataTable from '@/componets/DataTable';
import React, { useEffect, useState } from 'react'

const Home = () => {
     const [open, set_open] = useState(false); // 👈 your style (underscore_case)

    const data = [
        { name: "Product 1", price: 500, total_Amount:500, userAcecess:'Yes', status: "active" },

        { name: "This dialog doesn&apos;t have a close button in the top-right This dialog doesn&apos;t have a close button in the top-right", price: 800,  total_Amount:500, userAcecess:'NO', status: "inactive" },
        { name: "This dialog doesn&apos;t have a close button in the top-right This dialog doesn&apos;t have a close button in the top-right", price: 800,  total_Amount:500,userAcecess:'NO',  status: "inactive" },
        { name: "This dialog doesn&apos;t have a close button in the top-right", price: 800, total_Amount:500,  userAcecess:'NO', status: "inactive" },
        { name: "Product 5", price: 800,  total_Amount:500, userAcecess:'NO', status: "inactive" },
        { name: "Product 6", price: 800,  total_Amount:500, userAcecess:'NO', status: "inactive" },
        { name: "Product 27", price: 800,  total_Amount:500,userAcecess:'Yes',  status: "inactive" },
        { name: "Product 8", price: 800,  total_Amount:500, userAcecess:'Yes', status: "inactive" },
        { name: "Product 10", price: 800,  total_Amount:500, userAcecess:'Yes', status: "inactive" },
        { name: "This dialog doesn&apos;t have a close button in the top-right", price: 800, total_Amount:500,  userAcecess:'Yes', status: "inactive" },
         { name: "Product 1", price: 500, total_Amount:500, userAcecess:'Yes', status: "active" },

        { name: "Product 2", price: 800,  total_Amount:500, userAcecess:'NO', status: "inactive" },
        { name: "Product 3", price: 800,  total_Amount:500,userAcecess:'NO',  status: "inactive" },
        { name: "Product 4", price: 800, total_Amount:500,  userAcecess:'NO', status: "inactive" },
        { name: "Product 5", price: 800,  total_Amount:500, userAcecess:'NO', status: "inactive" },
        { name: "Product 6", price: 800,  total_Amount:500, userAcecess:'NO', status: "inactive" },
        { name: "Product 27", price: 800,  total_Amount:500,userAcecess:'Yes',  status: "inactive" },
        { name: "Product 8", price: 800,  total_Amount:500, userAcecess:'Yes', status: "inactive" },
        { name: "Product 10", price: 800,  total_Amount:500, userAcecess:'Yes', status: "inactive" },
        { name: "Product 11", price: 800, total_Amount:500,  userAcecess:'Yes', status: "inactive" }, { name: "Product 1", price: 500, total_Amount:500, userAcecess:'Yes', status: "active" },

        { name: "Product 2", price: 800,  total_Amount:500, userAcecess:'NO', status: "inactive" },
        { name: "Product 3", price: 800,  total_Amount:500,userAcecess:'NO',  status: "inactive" },
        { name: "Product 4", price: 800, total_Amount:500,  userAcecess:'NO', status: "inactive" },
        { name: "Product 5", price: 800,  total_Amount:500, userAcecess:'NO', status: "inactive" },
        { name: "Product 6", price: 800,  total_Amount:500, userAcecess:'NO', status: "inactive" },
        { name: "Product 27", price: 800,  total_Amount:500,userAcecess:'Yes',  status: "inactive" },
        { name: "Product 8", price: 800,  total_Amount:500, userAcecess:'Yes', status: "inactive" },
        { name: "Product 10", price: 800,  total_Amount:500, userAcecess:'Yes', status: "inactive" },
        { name: "Product 11", price: 800, total_Amount:500,  userAcecess:'Yes', status: "inactive" },
        
    ];

    return (
        <div>
            <Button onClick={() => set_open(true)}>
                Open Dialog
            </Button>
           

            

            <Dialog open={open} onOpenChange={set_open} >
              
                <DialogContent showCloseButton={false} className="max-w-2xl!">
                    <DialogHeader>
                        <DialogTitle>No Close Button</DialogTitle>
                        <DialogDescription>
                            This dialog doesn&apos;t have a close button in the top-right
                            corner.
                            This dialog doesn&apos;t have a close button in the top-right
                            corner.This dialog doesn&apos;t have a close button in the top-right
                            corner.This dialog doesn&apos;t have a close button in the top-right
                            corner.  This dialog doesn&apos;t have a close button in the top-right
                            corner.This dialog doesn&apos;t have a close button in the top-right
                            corner This dialog doesn&apos;t have a close button in the top-right
                            corner.
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>



            <div className=" mx-auto py-10 ">
                <DataTable columns={columns} data={data}  enable_pagination={true} page_size={15}  maxHeightTable='300px'/>
            </div>
             <div className=" mx-auto py-10 ">
                <DataTable columns={columns} data={data}  enable_pagination={true} page_size={15}  />
            </div>
           

        </div>
    )
}

export default Home
