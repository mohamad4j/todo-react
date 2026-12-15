import CategoryForm from "@/app/dashboard/categories/components/CategoryForm";
import CategoryList from "@/app/dashboard/categories/components/CategoryList";

export default function Categories() {
    return (
       <main>
           <h1 className="text-2xl font-bold">Categories</h1>
           <CategoryForm />
           <CategoryList />
       </main>
    )
}
