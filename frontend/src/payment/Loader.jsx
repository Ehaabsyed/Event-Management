const LoaderModal = () => {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50">
      <div className="box h-100 w-100 rounded-2xl flex justify-center items-center bg-green-200 p-10 shadow-xl">
        <div className="w-20 h-20 rounded-full border-4 border-green-500 border-t-transparent animate-spin"></div>
      </div>
    </div>
  );
};
export default LoaderModal;
