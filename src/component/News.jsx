import axios from "axios";
import { useEffect, useState } from "react";
function News() {
  let [datas, setData] = useState([]);
  let [currentPage, setCurrentPage]=useState(1);
  const itemCount=4;
  const lastIndex=itemCount*currentPage;
  const firstIndex=lastIndex-itemCount;
  let fxn = async () => {
    let res=await axios.get("https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=us&max=12&apikey=b4976293a93fbcea0b33fa04ae516224")
    setData(res.data.articles);
  }
  useEffect(()=>{
    fxn();
  },[]);
  const currentNews=datas.slice(firstIndex,lastIndex);
  const totalPages=Math.ceil(datas.length/itemCount);
  let buttons=[]
  for(let i=1;i<=totalPages;i++){
    buttons.push(<button key={i} onClick={()=>setCurrentPage(i)} className={`text-white p-4 m-1 rounded ${ currentPage === i ? "bg-amber-500" : "bg-amber-900"}`}>{i}</button>);
  }
  return (
    <div className="w-full flex flex-col justify-center items-center bg-gray-100">
      <ul className="bg-white shadow-xl rounded-2xl p-6 w-180 space-y-3">
        {
        datas.length>0?datas &&
          currentNews.map((e, id) => (
            <>
            <img src={e.image}/>
            <li
              key={id}
              className="px-4 py-3 bg-gray-50 rounded-lg hover:bg-blue-100 hover:scale-105 transition-all duration-200 cursor-pointer font-medium text-gray-700"
            >
              {e.title}
            </li>
            </>
          )):
          <>NO DATA FOUND</>
          }
      </ul>
      <div>
        <button onClick={()=>setCurrentPage(currentPage-1)} className="text-white p-4 m-1 rounded bg-blue-500">Prev</button>
        <button onClick={()=>setCurrentPage(currentPage+1)} className="text-white p-4 m-1 rounded bg-blue-500">next</button>
      </div>
      <div className="m-5">
          {buttons}
      </div>
    </div>
  );
}

export default News;
