import Tag from "../components/Tag/Tag"
import Container from "../components/Container/Container"
import { PiCrown } from "react-icons/pi";

const TimePeriod = () => {
  return (
    <div>
        <Container className="text-[#999999] rounded-2xl border-2 flex flex-col gap-4">
          <div className="flex flex-row justify-between items-center">
            <div>Time Period</div>
            <div className="text-xs">dd:mm:yyyy - dd:mm:yyyy</div>
          </div>
          <div className="flex flex-row gap-2">
          <Tag label="1 Month" className="text-[#999999]"/>
          <Tag label="3 Month" className="bg-gradient-to-b from-[#DD2A7B] via-[#9747FF] to-[#334CCA] bg-clip-text text-transparent"/>
          <Tag label="1 Year" className="text-[#999999]" icon={<span className="bg-gradient-to-b from-[#DD2A7B] via-[#9747FF] to-[#334CCA] b text-transparent">
<PiCrown className="w-3 h-3" />
    </span>} />
          </div>
        </Container>
        
    </div>
  )
}

export default TimePeriod
