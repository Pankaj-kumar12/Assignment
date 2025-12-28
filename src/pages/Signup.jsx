export default function Signup() {
  return (
    <div className="mt-2">
     <div>
       <div className="flex items-center gap-2 mb-1">
        <span className="text-2xl font-bold mb-6">Create your</span>
        <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center text-white text-sm mb-5">1</div>
      </div>
      <h1 className="text-2xl font-bold mb-10">PopX account</h1>

     </div>
      <div className="space-y-3">
        {["Full Name*", "Phone Number*", "Email Address*", "Password*", "Company Name"].map(f=>(
          <input key={f} placeholder={f} className="w-full border p-3 rounded"/>
        ))}

        <div>
          <p className="mb-1">Are you an Agency?</p>
          <label className="mr-4"><input type="radio" name="a" defaultChecked/> Yes</label>
          <label><input type="radio" name="a"/> No</label>
        </div>

        <button className="w-full bg-purple text-white py-3 rounded mt-4">
          Create Account
        </button>
      </div>
    </div>
  );
}