import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import * as Pages from "./Pages";
import ProtectedRoute from "./Components/ProtectedRoute";
import { Contact, MainLayout } from "./Components";
import MainDashboard from "./Components/Layout/MainDashboard";

function App() {
  return (
    <Router>
      <Routes>
       
        <Route path='*' element={<Pages.NotFound/>} />
        {/* الصفحات الرئيسية للموقع  */}
        <Route path="/" element={<MainLayout />}>
         {/* مسارات عامة */}
          <Route path="" element={<Pages.Home />} />
          <Route path="about" element={<Pages.About />} />
          <Route path="contact" element={<Contact />} />

          {/* مسارات المستخدم  */}
          <Route path="/reset-password" element={<Pages.resetPassword />} />
          <Route path="/login" element={<Pages.login />} />
          <Route path="/register" element={<Pages.Register />} />
          <Route path="/forgot-password" element={<Pages.ForgotPassword />} />
          
          {/*مسارات العقارات  */}
          <Route path="/properties" element={<Pages.Properties />} />
          <Route path="/properties/:id" element={<Pages.Property />} />
          <Route path="/properties/auction/:id" element={<Pages.PropertyAuction />} />


          {/* مسارات تحتاج ل تسجيل الدخول  */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Pages.Profile />} />
            <Route path="/change-password" element={ <Pages.changePassword /> }/>
            <Route path="/my-properties" element={<Pages.MyProperties />} />
            <Route path="/add-properties" element={<Pages.AddProperty />} />
            <Route path="/my-purchase/buyer" element={<Pages.MyPurchaseRequestsBuyer />} />
            <Route path="/my-purchase/seller" element={<Pages.MyPurchaseRequests />} />
            <Route path="/my-purchase/:id" element={<Pages.PurchaseRequestDetails />} />

          </Route>

        </Route>

      {/* صفحات الخاصة بالوحة القيادة */}
      <Route path="dashboard" element={<MainDashboard />} >
        <Route index element={<Pages.DashboardHome/>} />
        {/* <Route path="add-property" element={<Pages.AddProperty/>} /> */}
        <Route path="payment" element={<Pages.Payments/>} />
        <Route path="payment/:id" element={<Pages.PaymentDetails/>} />
        <Route path="pending-properties" element={<Pages.PendingProperties />} />
        <Route path="property-requests" element={<Pages.PropertyRequests />} />
        <Route path="properties/:id/edit" element={<Pages.PropertyEdit />} />
        <Route path="property/edit/:id" element={<Pages.PropertyEdit />} />
        <Route path="users" element={<Pages.UsersList />} />
        <Route path="add-property" element={<Pages.AddProperty />} />
        <Route path="users/add" element={<Pages.AddUser />} />
        <Route path="users/:id" element={<Pages.EditUser />} />
        <Route path="all-properties" element={<Pages.AllProperties />} />
        
      </Route>
      </Routes>


  
    </Router>
  );
}

export default App;
