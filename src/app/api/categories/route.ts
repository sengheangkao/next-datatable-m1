
//NextResponse  , NextRequest
// support with HTTP method (get , post , put , delete )
import { NextResponse } from "next/server";

export async function GET(){
    //logic will be written
    const response = await fetch(`${process.env.DUMMY_API_URL}/products/categories`);

    const responseData = await response.json();//convert json to js object 

    console.log(responseData)

    return NextResponse.json(responseData);
}