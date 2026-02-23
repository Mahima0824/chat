import Layout from '../layout/Layout';
import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';
import AccordionUi from '../pages/ui/ui-components/AccordionUi';
import CardUi from '../pages/ui/ui-components/CardUi';
import ButtonUi from '../pages/ui/ui-components/ButtonUi';
import AlertsUi from '../pages/ui/ui-components/AlertsUi';
import AvatarUi from '../pages/ui/ui-components/AvatarUi';
import BadgeUi from '../pages/ui/ui-components/BadgeUi';
import CarouselUi from '../pages/ui/ui-components/CarouselUi';
import DropDownUi from '../pages/ui/ui-components/DropDownUi';
import ModalUi from '../pages/ui/ui-components/ModalUi';
import PaginationUi from '../pages/ui/ui-components/PaginationUi';
import PopoverUi from '../pages/ui/ui-components/PopoverUi';
import ProgressbarUi from '../pages/ui/ui-components/ProgressbarUi';
import SpinnerUi from '../pages/ui/ui-components/SpinnerUi';
import TabUi from '../pages/ui/ui-components/TabUi';
import InputUi from '../pages/ui/ui-components/InputUi';
import FormLayout from '../pages/ui/forms/FormLayout';
import ThemeColor from '../pages/ui/ui-components/ThemeColor';
import FormValidation from '../pages/ui/forms/FormValidation';
import FormWizard from '../pages/ui/forms/FormWizard';
import BasicTablesUi from '../pages/ui/tables/BasicTablesUi';
import DataTablesUi from '../pages/ui/tables/DataTablesUi';
import ApexCharts from '../pages/ui/charts/ApexCharts';
import Recharts from '../pages/ui/charts/Recharts';
import Logistic from '../pages/dashboard/Logistic';
import Orders from '../pages/logistics/Orders';
import Inventory from '../pages/logistics/Inventory';
import Fleet from '../pages/logistics/Fleet';
import Chat from '../pages/app/Chat';
import Icons from '../pages/icons/Icons';
import Inbox from '../pages/app/email/Inbox';
import EmailDetails from '../pages/app/email/EmailDetails';
import Calender from '../pages/app/Calender';
import FileManager from '../pages/app/FileManager';
import Profile from '../pages/app/Profile';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ResetPassword from '../pages/auth/ResetPassword';
import TwoStepVerification from '../pages/auth/TwoStepVerification';
import Starter from '../pages/page/Starter';
import Pricing from '../pages/page/Pricing';
import Gallery from '../pages/page/Gallery';
import Error404 from '../pages/error/Error404';
import Error500 from '../pages/error/Error500';

const RoutesPath = () => {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    {/* Auth Routes */}
                    <Route path="/auth/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/auth/register" element={<Register />} />
                    <Route path="/auth/forgot-password" element={<ForgotPassword />} />
                    <Route path="/auth/reset-password" element={<ResetPassword />} />
                    <Route path="/auth/two-step-verification" element={<TwoStepVerification />} />

                    {/* Error Routes */}
                    <Route path="/error/404" element={<Error404 />} />
                    <Route path="/error/500" element={<Error500 />} />

                    {/* Protected Routes */}
                    <Route path="/" element={<Layout />}>
                        {/* Default → always go to login */}
                        <Route index element={<Navigate to="/auth/login" replace />} />
                        <Route path="dashboard/logistics" element={<Logistic />} />


                        {/* Logistics Routes */}
                        <Route path="logistics/orders" element={<Orders />} />
                        <Route path="logistics/inventory" element={<Inventory />} />
                        <Route path="logistics/fleet" element={<Fleet />} />

                        {/* App Pages */}
                        <Route path="pages/chat" element={<Chat />} />
                        <Route path="pages/calender" element={<Calender />} />
                        <Route path="pages/file-manager" element={<FileManager />} />
                        <Route path="pages/profile" element={<Profile />} />

                        {/* Email Routes */}
                        <Route path="email/inbox" element={<Inbox />} />
                        <Route path="email/Email_Details/:id" element={<EmailDetails />} />

                        {/* Page Routes */}
                        <Route path="page/starter" element={<Starter />} />
                        <Route path="page/pricing" element={<Pricing />} />
                        <Route path="page/gallery" element={<Gallery />} />

                        {/* UI Components */}
                        <Route path="ui-components/accordion" element={<AccordionUi />} />
                        <Route path="ui-components/alerts" element={<AlertsUi />} />
                        <Route path="ui-components/avatars" element={<AvatarUi />} />
                        <Route path="ui-components/badges" element={<BadgeUi />} />
                        <Route path="ui-components/cards" element={<CardUi />} />
                        <Route path="ui-components/buttons" element={<ButtonUi />} />
                        <Route path="ui-components/carousel" element={<CarouselUi />} />
                        <Route path="ui-components/dropdowns" element={<DropDownUi />} />
                        <Route path="ui-components/modals" element={<ModalUi />} />
                        <Route path="ui-components/pagination" element={<PaginationUi />} />
                        <Route path="ui-components/popovers" element={<PopoverUi />} />
                        <Route path="ui-components/progress-bars" element={<ProgressbarUi />} />
                        <Route path="ui-components/spinners" element={<SpinnerUi />} />
                        <Route path="ui-components/tabs" element={<TabUi />} />
                        <Route path="ui-components/inputs" element={<InputUi />} />
                        <Route path="ui-components/theme-colors" element={<ThemeColor />} />

                        {/* Forms */}
                        <Route path="forms/form-layouts" element={<FormLayout />} />
                        <Route path="forms/form-validation" element={<FormValidation />} />
                        <Route path="forms/form-wizard" element={<FormWizard />} />

                        {/* Tables */}
                        <Route path="tables/basic-tables" element={<BasicTablesUi />} />
                        <Route path="tables/data-tables" element={<DataTablesUi />} />

                        {/* Charts */}
                        <Route path="charts/apex-charts" element={<ApexCharts />} />
                        <Route path="charts/recharts" element={<Recharts />} />

                        {/* Icons & Home */}
                        <Route path="icons" element={<Icons />} />
                    </Route>

                </Routes>
            </BrowserRouter>
        </>
    )
}

export default RoutesPath;
