import {useState, useEffect} from "react"

function useCurrencyInfo(currency){
    const [data,setData]=useState({});
    useEffect(()=>{
        fetch(`https://v6.exchangerate-api.com/v6/ee05d8dc5ebba5214b9314ac/latest/${currency}`)
        .then(res=>res.json())
        .then(res=>setData(res.conversion_rates))
    }
    ,[currency])
    console.log(data)
    return data;
}

export default useCurrencyInfo;