import type {TagProps} from "./Tag.types"

const Tag = ({ label, icon, className = "" }: TagProps) => {
  return (
    <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-2xl border border-[#F2F2F2] font-medium ${className}`}>
       {icon && <span className="inline-flex items-center">{icon}</span>}
      <span>{label}</span>
    </div>
  )
}

export default Tag
