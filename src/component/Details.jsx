import { useParams } from 'react-router-dom';

export default function Details() {
    let {id} = useParams();
  return (
    <div className='text-xl font-bold'>Details for item {id}</div>
  )
}
