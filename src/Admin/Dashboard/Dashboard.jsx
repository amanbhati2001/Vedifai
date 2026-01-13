import React from 'react'
import DashboardCards from './Cards/Cards';
import DashboardSection from './ChartPart/Second';
import LMS from './New/New';
import ModalSystem from './ChartPart/Second';

function Dashboard() {
  return (
    <div>
     <DashboardCards/>
      <LMS/>
     <ModalSystem/>
    
    </div>
  )
}

export default Dashboard
