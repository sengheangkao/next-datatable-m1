import { columns, Products } from "./columns";
import { DataTable } from "./data-table";


async function getData(): Promise<Products[]> {
  // Fetch data from your API here.
  const response = await fetch(`${process.env.DUMMY_API_URL}/products`);
  const products = await response.json(); //convert json -> js object
  console.log(`==> Products Response❤️❤️❤️`)
  return products.products;
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}