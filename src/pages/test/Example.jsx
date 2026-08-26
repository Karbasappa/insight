import { useState, useEffect } from "react";
import axios from "axios";
const page = () => {

    const [count, setCount] = useState(0)
    const [value, setValue] = useState("Hi React..!")
    const [toggle, setToggle] = useState(0)
    const display = () =>{setCount(count + 1)}

    useEffect(() => {
        console.log("useEffect called");
    }, []);

    function handleClick() {
        axios.get('http://localhost:8081/home/test')
            .then(response => {
                console.log('API Response:', response.data);
                setValue(response.data); // Assuming the API returns a JSON object with a 'value' property
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            });
    }
    return (<div>
        <p>{count}</p>
        <button onClick={display}>click</button>
        {/* <button onClick={() => setValue(value + 1)}>click</button> */}
        <button onClick={() => setToggle(!toggle)}>Toggle</button>
        {toggle && <p>{value}</p>}

        <button onClick={handleClick}>Get data</button>
    </div>
);
}

export default page;