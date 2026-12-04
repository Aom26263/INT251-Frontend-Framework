export default function DemoSubmit(){
function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  console.log("handle event")
  
}
  return (
    <>
    <form onSubmit={handleSubmit}>
    <input name="email" />
    <input type="submit" />
    </form>
    </>
  ) ;
}
