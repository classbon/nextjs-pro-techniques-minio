import { FC, Suspense } from "react";
import ProductCategories from "./category-filter/categories";
import ProductTypes from "./type-filter/types";
import ProductColors from "./color-filter/colors";
import SidebarTitle from "./sidebar-title";

const Sidebar:FC = () => {
    return (
        <>
        <aside className="sticky top-4">
            <SidebarTitle/>
            <h4 className="font-semibold">براساس دسته بندی</h4>
            <Suspense fallback={<p className="text-secondary">در حال دریافت اطلاعات...</p>}>
            
            <ProductCategories/>
            </Suspense>
            <h4 className="font-semibold mt-6">براساس نوع</h4>
            <Suspense fallback={<p className="text-secondary">در حال دریافت اطلاعات...</p>}>
            <ProductTypes/>
            </Suspense>
            <h4 className="font-semibold mt-6">براساس رنگ</h4>
            <Suspense fallback={<p className="text-secondary">در حال دریافت اطلاعات...</p>}>
            <ProductColors/>
            </Suspense>
        </aside>
        </>
    )
}
export default Sidebar;