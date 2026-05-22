import {Graphs} from "../pages/graphs/Graphs.tsx";
import {Buyer} from "../pages/flow/Buyer.tsx";
// import {Dashboard} from "../pages/dashboard/Dashboard.tsx";
// import {PixelToken} from "../pages/pixelToken/PixelToken.tsx";
// import {AppCatalog} from "../pages/appCatalog/AppCatalog.tsx";
// import {Apps} from "../components/svg/Apps.tsx";
// import {Facebook} from "../components/svg/Facebook.tsx";
// import {Statistic} from "../components/svg/Statistic.tsx";
import {AddFlow} from "../components/svg/AddFlow.tsx";
import {Segment} from "../components/svg/Segment.tsx";

export const routes = [
    //  {id: 111, path: "/app-catalog", title: 'Приложения', component: AppCatalog, icon: Apps},
    // {id: 112, path: "/pixel-token", title: 'Pixel Token', component: PixelToken, icon: Facebook},
    //  {id: 113, path: "/dashboard", title: 'Статистика', component: Dashboard, icon: Statistic},
    {id: 114, path: "/buyer", title: 'Баеры', component: Buyer, icon: AddFlow},
    {id: 115, path: "/graphs", title: 'Расходы', component: Graphs, icon: Segment},
]