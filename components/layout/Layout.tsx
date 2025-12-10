import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { PropertyProps } from "@/interfaces";
import { PROPERTYLISTINGSAMPLE } from "@/constants";

interface LayoutProps {
  children: React.ReactNode;
}

// Define a type for components that accept searchResults
interface WithSearchResultsProps {
  searchResults?: PropertyProps[];
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [searchResults, setSearchResults] = useState<PropertyProps[]>(PROPERTYLISTINGSAMPLE);

  return (
    <>
      <Header setSearchResults={setSearchResults} />
      <main className="min-h-screen">
        {/* Pass searchResults as a prop to all children */}
        {React.Children.map(children, child => {
          if (React.isValidElement<WithSearchResultsProps>(child)) {
            // Type-safe way to pass props
            const props: WithSearchResultsProps = { searchResults };
            return React.cloneElement(child, props);
          }
          return child;
        })}
      </main>
      <Footer />
    </>
  );
};

export default Layout;