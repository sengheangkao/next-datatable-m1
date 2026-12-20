'use client'

import useSWR from 'swr'
import CategoryProductComponent, {CategoryInf} from './CategoryProductComponent';
import { Key } from 'lucide-react';



const fetcher = (arg:string)=>fetch(arg)
.then((data) => data.json()) //json to js object
.then(data => data) //
.catch(error => error)

export default function CategoryProductListComponent() {

    ///useSWR to fetch data from api
    // const { data, error, isLoading } = useSWR(
    //   `${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products/categories` ,
    //   fetcher,
    // );
    const { data, error, isLoading } = useSWR(
      `/api/categories`,
      fetcher,
    );

    //state of promise
    //pending=isLaoding , resolvle , reject 

    //handle error and loading
    if (error) return <div>failed to load</div>;
    if (isLoading) return <div>loading...</div>;
  return (
    <section className='container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-4'>
        {
            data.map(
                ({ slug , name , url }: CategoryInf) =>(
                    <CategoryProductComponent
                    key={slug}
                    slug={slug}
                    name={name}
                    url={url} />
                )
            )
        }

    </section>
  )
}
