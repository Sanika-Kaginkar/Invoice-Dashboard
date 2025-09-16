import Container from "../components/Container/Container";
import Nav from "./Nav";
import { AiOutlinePlusCircle } from "react-icons/ai";
import TimePeriod from "./TimePeriod";

const Dashboard = () => {
  return (
    <>
      <div className="flex flex-col justify-center gap-4">
        <Nav />
        <div className="p-3 flex flex-col gap-4">
          <Container className="border-[#F2F2F2] bg-[#F2F2F2] rounded-4xl lg:w-screen flex flex-col items-center gap-2 p-6">
            
            <span>
              <AiOutlinePlusCircle className="w-[64px] h-[64px] bg-gradient-to-b from-[#DD2A7B] via-[#9747FF] to-[#334CCA] mask mask-circle" />
            </span>
            
            <p className="text-2xl font-semibold bg-gradient-to-b from-[#DD2A7B] via-[#9747FF] to-[#334CCA] bg-clip-text text-transparent">
              Create New Invoice
            </p>
            
            <p className="text-xs text-[#999999]">
              Start by creating and sending new invoice
            </p>
          
          </Container>

          <p className="text-[#8134AF] text-xs font-normal text-center p-2.5">
            Or Upload an existing invoice and set payment reminder
          </p>

          <TimePeriod />
          
          <Container className="text-[#999999] rounded-2xl border-2 flex-col">
             <div> Total Earning</div>
              <div className="text-[#8134AF] text-xl font-semibold">$1,25,000</div>
            </Container>

          <div className="flex flex-row justify-between gap-2">
            <Container className="text-[#999999] rounded-2xl border-2 flex-col">
             <div> Payment Awaited</div>
              <div className="text-[#8134AF] text-lg font-semibold">$25,000</div>
            </Container>
            <Container className="text-[#999999] rounded-2xl border-2 flex-col">
              <div>   Payment Overdue</div>
              <div className="text-[#8134AF] text-lg font-semibold">$25,000</div>
            </Container>
          </div>

          <Container className="text-[#6B7280] rounded-2xl border-2 h-[412px]">
            Income Trend
            <p className="text-[#6B7280]">
              Your monthly income and growth for the last 6 months.
            </p>
          </Container>

          <div className="text-[#999999]">Your Invoices</div>

        </div>
      </div>
    </>
  );
};

export default Dashboard;
