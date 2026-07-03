import { Star, Quote } from "lucide-react";

interface TestimonialProps {
  id: number;
  name: string;
  petName: string;
  content: string;
  rating: number;
}

export default function Testimonial({ name, petName, content, rating }: TestimonialProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${i < rating ? "text-warm-400 fill-warm-400" : "text-gray-200"}`}
          />
        ))}
      </div>
      
      <div className="relative mb-4">
        <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary-100" />
        <p className="text-gray-600 leading-relaxed pl-6">
          {content}
        </p>
      </div>
      
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
          <span className="text-primary-500 font-semibold text-lg">
            {name.charAt(0)}
          </span>
        </div>
        <div>
          <div className="font-semibold text-gray-800">{name}</div>
          <div className="text-sm text-gray-500">爱宠：{petName}</div>
        </div>
      </div>
    </div>
  );
}
