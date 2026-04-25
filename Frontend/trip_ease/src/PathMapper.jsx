import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import App from './App.jsx'
import AboutUs from './components/common/AboutUs'
import ContactUs from './components/common/ContactUs.jsx'
import AdminLogin from './components/admin/AdminLogin.jsx'
import CompanyLogin from './components/company/CompanyLogin.jsx'
import UserLogin from './components/user/UserLogin.jsx'
import UserReg from './components/user/UserReg.jsx'
import Feedback from './components/user/Feedback.jsx'
import AdminDashboard from './components/admin/AdminDashboard.jsx'
import UserDashboard from './components/user/UserDashboard.jsx'
import AllContacts from './components/admin/AllContacts.jsx'
import AllUsers from './components/admin/AllUsers.jsx'
import AllFeedbacks from './components/admin/AllFeedbacks.jsx'
import CompanyReg from './components/company/companyReg.jsx'
import CompanyDashboard from './components/company/CompanyDashboard.jsx'
import AllCompanies from './components/admin/AllCompanies.jsx'
import AdminEditProfile from './components/admin/AdminEditProfile.jsx'
import UserEditProfile from './components/user/UserEditProfile.jsx'
import CompanyEditProfile from './components/company/CompanyEditProfile.jsx'
import ChangePassword from './components/admin/ChangePassword.jsx'
import UserChangePassword from './components/user/UserChangePassword.jsx'
import CompanyChangePassword from './components/company/CompanyChangePassword.jsx'
import ProfileUpload from './components/admin/ProfileUpload.jsx'
import AllTravelPlanner from './components/user/AllTravelPlanner.jsx'
import FetchFeedback from './components/common/FetchFeedback.jsx'
import UserProfileUpload from './components/user/UserProfileUpload.jsx'
import CompanyProfileUpload from './components/company/CompanyProfileUpload.jsx'
import RoutePlannerPage from './components/user/RoutePlannerPage.jsx'
import RoutePlanner from './components/common/RoutePlanner.jsx'
import TripPackages from './components/company/TripPackages.jsx'
import CityPlaces from './components/common/CityPlaces.jsx'
import TripDetails from './components/user/TripDetails.jsx'
import MyTrips from './components/company/MyTrips.jsx'
import BookTrips from './components/user/BookTrips.jsx'
import BookingRequest from './components/company/BookingRequest.jsx'
import MyBookingTripStatus from './components/user/MyBookingTripStatus.jsx'
import HelpPage from './components/common/HelpPage.jsx'
function PathMapper() {
  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<App/>}></Route>
                <Route path='/about' element={<AboutUs/>}></Route>
                <Route path='/contact' element={<ContactUs/>}></Route>
                <Route path='/adminLogin' element={<AdminLogin/>}></Route>
                <Route path='/companyLogin' element={<CompanyLogin/>}></Route>
                <Route path='/userLogin' element={<UserLogin/>}></Route>
                <Route path='/userReg' element={<UserReg/>}></Route>
                <Route path='/feedback' element={<Feedback/>}></Route>
                <Route path='/admindashboard' element={<AdminDashboard/>}></Route>
                <Route path='/userdashboard' element={<UserDashboard/>}></Route>
                <Route path='/allContacts' element={<AllContacts/>}></Route>
                <Route path='/allUsers' element={<AllUsers/>}></Route>
                <Route path='/allFeedbacks' element={<AllFeedbacks/>}></Route>
                <Route path='/companyReg' element={<CompanyReg/>}></Route>
                <Route path='/allCompanies' element={<AllCompanies/>}></Route>
                <Route path='companydashboard' element={<CompanyDashboard/>}></Route>
                <Route path='/adminEditProfile' element={<AdminEditProfile/>}></Route>
                <Route path='/userEditProfile' element={<UserEditProfile/>}></Route>
                <Route path='/companyEditProfile' element={<CompanyEditProfile/>}></Route>
                <Route path='/changePassword' element={<ChangePassword/>}></Route>
                <Route path='/userChangePassword' element={<UserChangePassword/>}></Route>
                <Route path='/companyChangePassword' element={<CompanyChangePassword/>}></Route>
                <Route path='/profileUpload' element={<ProfileUpload/>}></Route>
                <Route path='/alltravelPlanner' element={<AllTravelPlanner/>}></Route>
                <Route path='/fetchFeedback' element={<FetchFeedback/>}></Route>
                <Route path='/userprofileUpload' element={<UserProfileUpload/>}></Route>
                <Route path='/companyprofileUpload' element={<CompanyProfileUpload/>}></Route>
                <Route path='/routePlannerPage' element={<RoutePlannerPage/>}></Route>
                <Route path='/routePlanner' element={<RoutePlanner/>}></Route>
                <Route path='/tripPackages' element={<TripPackages/>}></Route>
                <Route path='/cityPlaces' element={<CityPlaces/>}></Route>
                <Route path='/tripDetails/:emailId' element={<TripDetails/>}></Route>
                <Route path='/viewtrips' element={<MyTrips/>}></Route>
                <Route path="/bookTrips/:tripId/:plannerEmail" element={<BookTrips/>}></Route>
                <Route path='/bookingRequest' element={<BookingRequest/>}></Route>
                <Route path='/myBookingTripStatus' element={<MyBookingTripStatus/>}></Route>
                <Route path="/help" element={<HelpPage />} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default PathMapper