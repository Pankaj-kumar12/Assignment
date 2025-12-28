export default function Profile() {
  return (
    <div className="">
      <h1 className="text-xl font-semibold mb-4">Account Settings</h1>

      <div className=" min-h-full ">
        <div className="flex items-center gap-4 mb-4">
        <div className="relative">
          <img src="https://i.pravatar.cc/100" className="w-16 h-16 rounded-full"/>
          <div className="absolute bottom-0 right-0 bg-purple text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">✎</div>
        </div>
        <div>
          <p className="font-semibold">Marry Doe</p>
          <p className="text-gray-500 text-sm">Marry@Gmail.com</p>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 ">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>
      </div>

      <hr className="border-dashed"/>
    </div>
  );
}





// export default function Profile() {
//   return (
//     <div className="w-full">
//       <h1 className="text-xl font-semibold mb-4">Account Settings</h1>

//       {/* Gray background section full width & height */}
//       <div className="bg-gray-200 w-full min-h-screen p-4">
//         <div className="flex items-center gap-4 mb-4">
//           <div className="relative">
//             <img
//               src="https://i.pravatar.cc/100"
//               className="w-16 h-16 rounded-full"
//             />
//             <div className="absolute bottom-0 right-0 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//               ✎
//             </div>
//           </div>

//           <div>
//             <p className="font-semibold">Marry Doe</p>
//             <p className="text-gray-500 text-sm">Marry@Gmail.com</p>
//           </div>
//         </div>

//         <p className="text-gray-600 text-sm mb-4">
//           Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
//           Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
//         </p>

//         <hr className="border-dashed border-gray-400" />
//       </div>
//     </div>
//   );
// }
