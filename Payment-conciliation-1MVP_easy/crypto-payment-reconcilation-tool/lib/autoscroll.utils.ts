// function handling the scroll to top...
export function ScrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
}

export function scrollToBottom(elementRef:React.RefObject<HTMLDivElement | null>) {
  if (elementRef.current) elementRef.current.scrollTo({ top: elementRef.current.scrollHeight, left: 0 , behavior: "smooth" });
  
}

export const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); // for autoscroll to sections...