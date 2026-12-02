import React from 'react'
import Card from './component/Card'

export const App = () => {


const jobs = [
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjiOvp6MXrCUMD7_9x01HieBQHFLPePd8uRokw53_eEcw3O0nXlHEfB1H6&s=10",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    name: "Amazon",
    datePosted: "10 days ago",
    post: "Java Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/meta.com",
    name: "Meta",
    datePosted: "2 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/apple.com",
    name: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/netflix.com",
    name: "Netflix",
    datePosted: "3 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Pune, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/microsoft.com",
    name: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48/hour",
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/nvidia.com",
    name: "NVIDIA",
    datePosted: "6 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/adobe.com",
    name: "Adobe",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$52/hour",
    location: "Noida, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/oracle.com",
    name: "Oracle",
    datePosted: "1 week ago",
    post: "Java Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$42/hour",
    location: "Chennai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/salesforce.com",
    name: "Salesforce",
    datePosted: "10 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$58/hour",
    location: "Gurgaon, India"
  }
];



    return (
        <div className='parent'>
            {jobs.map(function(elem)
            {
                return <Card company={elem.name} post={elem.post} tag1={elem.tag1} brandlogo ={elem.brandlogo} pay={elem.pay} tag2={elem.tag2} location ={elem.location}/>

            })}
           

            </div>

    
    )
}

export default App