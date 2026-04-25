import React from 'react'
import AdminHeader from '../admin/AdminHeader'
import axios from 'axios'
import { useState, useEffect, useCallback } from 'react'
import CompanyDetail from './CompanyDetail'

function AllCompanies() {

  const APIURL = "http://localhost:9090/admin/allCompanies"
  const [companydata, setCompanyData] = useState([])

  const fetchData = useCallback(async () => {
    try {
      const serverResponse = await axios.get(APIURL)
      console.log(serverResponse.data)
      setCompanyData(serverResponse.data || [])
    } catch (error) {
      console.log(error)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return (
    <>
      <AdminHeader />
      <CompanyDetail 
        companyArray={companydata} 
        refreshData={fetchData}
      />
    </>
  )
}

export default AllCompanies