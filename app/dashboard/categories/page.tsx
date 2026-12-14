import NewFormCategory from "@/app/dashboard/categories/components/NewForm";
import CategoryList from "@/app/dashboard/categories/components/List";

export default function Categories() {
    return (
       <main>
           <h1 className="text-2xl font-bold">Categories</h1>
           <NewFormCategory />
           <CategoryList />
       </main>
    )
}
