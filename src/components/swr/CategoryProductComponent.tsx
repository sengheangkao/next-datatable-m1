import Link from "next/link";

export interface CategoryInf {
    slug : string ,
    name : string ,
    url : string ,
}


export default function CategoryProductComponent({
    slug, name, url
}: CategoryInf
) {
    return(
        <section className="container border p-4">
            <h1>
                Category Slug: {slug}
            </h1>
            <hr>
            </hr>
            <h2>
                Category Name: {name}
            </h2>
        </section>
    )
}