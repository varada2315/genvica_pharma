import { Layout } from "@/components/layout";
import { brands, products } from "@/lib/data";
import { useRoute } from "wouter";
import { ArrowLeft, Pill, Syringe, Tablets, Package } from "lucide-react";
import { Link } from "wouter";
import NotFound from "@/pages/not-found";
import { cn } from "@/lib/utils";

export default function BrandPage() {
  const [match, params] = useRoute("/brands/:id");

  if (!match) return <NotFound />;

  const brand = brands.find(b => b.id === params.id);
  
  if (!brand) return <NotFound />;

  const brandProducts = products.filter(p => p.brandId === brand.id);

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "Tablet": return <Tablets className="w-5 h-5" />;
      case "Capsule": return <Pill className="w-5 h-5" />;
      case "Syrup": return <Package className="w-5 h-5" />; // Placeholder
      case "Injection": return <Syringe className="w-5 h-5" />;
      default: return <Package className="w-5 h-5" />;
    }
  };

  return (
    <Layout>
      {/* Brand Header */}
      <div className="bg-slate-50 border-b border-border">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <Link href="/#brands" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors text-sm font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Brands
          </Link>
          
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className={cn("w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-4xl shadow-xl", brand.logoColor)}>
              {brand.name[0]}
            </div>
            <div>
              <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-3">{brand.name}</h1>
              <p className="text-xl text-muted-foreground max-w-2xl">{brand.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="font-heading font-semibold text-2xl text-foreground mb-8 pb-4 border-b border-border">
          Available Products
        </h2>

        {brandProducts.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <p className="text-muted-foreground">No products listed for this division yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brandProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl p-6 border border-border shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-slate-50 text-primary group-hover:bg-blue-50 transition-colors">
                    {getCategoryIcon(product.category)}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wide">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="font-heading font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-slate-500">Dosage:</span> {product.dosage}
                </p>
                
                <div className="mt-6 pt-4 border-t border-border flex items-center text-sm font-medium text-primary cursor-default">
                  View Details <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
