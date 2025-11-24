import React from "react";

function Background() {
  return (
    <>
      <div className="fixed w-full h-screen z-10">
        <div className="text-center py-16 text-zinc-600 font-semibold text-xl">
          Documents
        </div>
        <h2 className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-[13vw] tracking-tighter leading-none font-semibold text-zinc-900">
          Docs.
        </h2>
      </div>
    </>
  );
}

export default Background;
