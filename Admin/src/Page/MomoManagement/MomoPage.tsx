import Header from '@/Components/Header/Header';
import type { FC } from "react"



const MomoPage: FC = () => {
    return (
        <>
            <div className="p-6">
                 <Header />
                 <div className="flex items-center justify-center w-full h-16">
                   <h1 className="text-2xl font-bold text-center text-gray-800">Báo cáo và thống kê</h1>
                 </div>
               </div>
        </>
    )
}

export default MomoPage;