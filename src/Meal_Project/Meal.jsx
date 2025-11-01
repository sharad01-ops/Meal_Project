import React, { useEffect, useState } from "react";
import'./meal.css'

const Meal = () => {
  const [mealData, setmealData] = useState([]);
  const [search, setSearch] = useState("indian");
  const [inputData, setinputData] = useState(" ");
  useEffect(() => {
    const fetchDataFromApi = async () => {
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${search}`
      );

      const data = await api.json();
      console.log(data.meals);
      setmealData(data.meals);
    };
    fetchDataFromApi();
  }, [search]);

  const submitHandler=async(e)=>{
    e.preventDefault()
    
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputData}`
      );

      const data = await api.json();
      console.log("search data=",data.meals);
      setmealData(data.meals);
      setinputData(" ");
    }
  

  return (
    <>
      <div className="mx-auto text-center">
        <button onClick={()=>setSearch('Indian')}
        type="button" className="btn btn-outline-primary">
          Indian
        </button>
        <button onClick={()=>setSearch('british')}
        type="button" className="btn btn-outline-secondary">
          British{" "}
        </button>
        <button onClick={()=>setSearch('Canadian')}
        type="button" className="btn btn-outline-success">
          Canadian
        </button>
        <button onClick={()=>setSearch('american')}
        type="button" className="btn btn-outline-danger">
          American
        </button>
        <button onClick={()=>setSearch('thai')}
        type="button" className="btn btn-outline-warning">
          Thai
        </button>
        <button onClick={()=>setSearch('russian')}
        type="button" className="btn btn-outline-info">
          Russian
        </button>
      </div>
      <form onSubmit={submitHandler} className="mx-auto text-center my-3">
        <input onChange={(e)=>setinputData(e.target.value)}  type="text" />
        
      </form>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {mealData.map((data) => (
          <div key={data.idMeal} style={{ textAlign: "center" }}>
            <div>
              <img
                src={data.strMealThumb}
                alt=""
                style={{
                  width: "220px",
                  borderRadius: "10px",
                  border: "2px solid brown",
                }}
              />
            </div>
            <h5>{data.strMeal}</h5>
          </div>
        ))}
      </div>
    </>
  );
};

export default Meal;
