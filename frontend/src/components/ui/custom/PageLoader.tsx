function PageLoader() {
  return (
    <div role="status" className="flex min-h-[60vh] items-center justify-center">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-[#FFEAF6] border-t-[#E80071]" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default PageLoader;
