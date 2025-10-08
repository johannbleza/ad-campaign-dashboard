"use client";

import GridView from "@/components/GridView";
import ListView from "@/components/ListView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Campaign } from "@/types";
import { ArrowDownUp, ArrowUpDown, Grid2x2, List, Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [listView, setListView] = useState(false);
  const [sortAsc, setSortAsc] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [data, setData] = useState<Campaign[]>([]);

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );
      const parsedResponse = await response.json();
      setData(parsedResponse);
      setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle sorting of data
  const filterSortData = () => {
    // Search query
    const query = searchQuery.toLowerCase();
    const filtered = data.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.id.toString().includes(query),
    );

    // Toggle sort by title
    filtered.sort((a, b) => {
      return sortAsc
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title);
    });

    return filtered;
  };

  return (
    <main className="lg:max-w-3/4 p-4 mx-auto mt-8 flex flex-col gap-6">
      {/* Header Title */}
      <header>
        <h1 className="text-4xl font-bold mb-2">Ad Campaign Dashboard</h1>
        <p className="text-muted-foreground">View and manage campaigns</p>
      </header>
      {/* Filters and Control */}
      <div className="flex flex-col gap-3 sm:flex-row justify-between items-start">
        {/* Search Input */}
        <div className="relative  justify-center items-center w-72 sm:w-100">
          <Search className="inset-2.5 size-4 text-muted-foreground absolute" />
          <Input
            name="query"
            className="pl-8"
            placeholder="Search by title or ID..."
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Sort Buttons */}
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setListView(!listView)}>
            {listView ? (
              <>
                <List />
                List View
              </>
            ) : (
              <>
                <Grid2x2 />
                Grid View
              </>
            )}
          </Button>
          <Button variant="outline" onClick={() => setSortAsc(!sortAsc)}>
            {sortAsc ? (
              <>
                <ArrowUpDown />
                Sort by Title (A-Z)
              </>
            ) : (
              <>
                <ArrowDownUp />
                Sort by Title (Z-A)
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && <h1>Loading Campaigns...</h1>}

      {/* No results */}
      {!isLoading && filterSortData().length == 0 && <h1>No results found</h1>}

      {/* Campaign List */}
      {!isLoading && filterSortData().length > 0 && (
        <h1 className="font-medium text-xl">
          {searchQuery.length != 0 ? "Filtered" : "All"} Campaigns (
          {filterSortData().length})
        </h1>
      )}

      {!isLoading &&
        filterSortData().length > 0 &&
        (listView ? (
          <ListView campaigns={filterSortData()} />
        ) : (
          <GridView campaigns={filterSortData()} />
        ))}
    </main>
  );
}
