import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col justify-between h-full">
      <div className="relative h-40">
        {[1,2,3,4,5,6].map((n,i)=>(
          <div key={n}
            className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white absolute"
            style={{ top: i*20, left: i*30 }}
          >{n}</div>
        ))}
      </div>

      <div className="mt-40">
        <h1 className="text-2xl font-bold mb-2">Welcome to PopX</h1>
        <p className="text-gray-500">
          Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit.
        </p>
      </div>

      <div className="space-y-3 mt-25">
        <button onClick={()=>navigate("/signup")} className="w-full bg-purple text-white py-3 rounded">
          Create Account
        </button>
        <button onClick={()=>navigate("/login")} className="w-full bg-lightPurple text-purple py-3 rounded">
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}