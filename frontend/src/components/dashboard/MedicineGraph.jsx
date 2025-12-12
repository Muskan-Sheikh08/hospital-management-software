import React from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

export const data  = {
  labels: ["Paracetamol", "Vitamins Tablets", "Antacid Tablets", "Others"],
  datasets: [
    {
      label: "Medicine Sold",
      data: [55, 12, 25, 8],
      backgroundColor: ["#61A6F1", "#E7C86A", "#7BCC8F", "#DB79C5"],
      borderWidth: 0,
    },
  ],
};

const options = {
  plugins: {
    legend: {
      display: false,
    },
    datalabels: {
      color: "white",
      font: {
        size: 14,
        weight: "bold",
      },
      formatter: (value, context) => {
        const dataArr = context.chart.data.datasets[0].data;
        const total = dataArr.reduce((acc, val) => acc + val, 0);
        const percentage = ((value / total) * 100).toFixed(0);
        return  `${percentage}%`;
      },
    },
  },
  cutout: "60%",
};


const MedicineGraph = () => {
  return (
    <div className=' bg-white  m-1 pt-2 rounded shadow-lg' style={{height:"250px" , width:"40%"}}>

      <div className="d-flex mx-2">
      <div>
        <h5>Top Medicine Sold</h5>
      </div>

      <div className="btn-group ">
  <button type="button" className="btn  dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
   Select
  </button>
  <ul className="dropdown-menu">
    <li><a className="dropdown-item" href="#">Daily</a></li>
    <li><a className="dropdown-item" href="#">Weekly</a></li>
    <li><a className="dropdown-item" href="#"> Monthly</a></li>
    <li><a className="dropdown-item" href="#">All</a></li>
  </ul>
</div>
</div>

<div className='d-flex p-1'>
<ul className="p-2 m-2">
  <li >Paracetamol</li>
  <li  >Vitamin Tablets</li>
  <li  >Antacid Tablets</li>
  <li  >Others</li>
</ul>

<div style={{ width: "50%" }}>
          <Doughnut data={data} options={options} />
        </div>
</div>
    </div>
  )
}

export default MedicineGraph
