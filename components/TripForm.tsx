import React, { useMemo, useState, useEffect } from "react";
import { TripDetails, availableActivities } from "@/types";
import CityAutocomplete from "./city-autocomplete";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./ui/Card";
import { Button } from "./ui/button";
import { Input } from "./ui/Input";
import DatePicker from "./ui/DatePicker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";

interface TripFormProps {
  tripDetails: TripDetails;
  onDetailsChange: (details: Partial<TripDetails>) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const TripForm: React.FC<TripFormProps> = ({
  tripDetails,
  onDetailsChange,
  onSubmit,
  isLoading,
}) => {
  const [activity, setActivity] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");

  const handleActivityToggle = (activity: string) => {
    const newActivities = tripDetails.activities.includes(activity)
      ? tripDetails.activities.filter((a) => a !== activity)
      : [...tripDetails.activities, activity];
    onDetailsChange({ activities: newActivities });
  };

  const handleAddActivities = () => {
    if (inputValue.trim()) {
      const newActivities = inputValue
        .split(",")
        .map((a) => a.trim())
        .filter((a) => a);
      setActivity((prev) => [...prev, ...newActivities]);
      setInputValue("");
      onDetailsChange({
        activities: [...tripDetails.activities, ...newActivities],
      });
    }
  };

  const activityList = useMemo(() => {
    return [...availableActivities, ...activity];
  }, [activity]);

  return (
    <Card className="animate-fade-in h-full overflow-y-auto">
      <CardHeader className="p-3">
        <CardTitle>Plan Your Journey</CardTitle>
        <CardDescription>
          {`Tell us about your dream trip and we'll create the perfect itinerary`}
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4 p-3">
        <div className="flex flex-col gap-4 relative">
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Destination
          </label>
          <CityAutocomplete
            value={tripDetails.destination}
            onChange={(value) => onDetailsChange({ destination: value })}
            placeholder="Where would you like to go?"
          />
        </div>

        <div className="flex gap-4">
          <DatePicker
            label="Date Range"
            value={{
              startDate: tripDetails.startDate,
              endDate: tripDetails.endDate,
            }}
            onChange={(e) => onDetailsChange(e)}
          />
        </div>
        <div className="flex flex-col gap-4">
          <label className="text-sm font-medium leading-none">
            Number of Travelers
          </label>
          <Select
            onValueChange={(value) => {
              console.log("e", value);
              onDetailsChange({ personCount: +value });
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select People" />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? "Person" : "People"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <label className="flex flex-col gap-4">
          <span className="text-sm font-medium leading-none">Budget (₹)</span>
          <Input
            type="number"
            value={tripDetails.budget}
            placeholder="Enter your budget"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onDetailsChange({ budget: parseInt(e.target.value) })
            }
            className=""
          />
        </label>

        <div className="flex flex-col gap-4">
          <label className="text-sm font-medium leading-none">Interests</label>
          <div className="grid grid-cols-1 gap-3">
            {activityList
              .filter((v) => v.length)
              .map((activity) => (
                <Label key={activity} className="flex items-center gap-2">
                  <Checkbox
                    className={`peer/${activity}`}
                    checked={tripDetails.activities.includes(activity)}
                    onClick={() => handleActivityToggle(activity)}
                  />
                  <span
                    className={`peer-checked/${activity}:text-primary-foreground text-sm font-medium leading-none cursor-pointer`}
                  >
                    {activity}
                  </span>
                </Label>
              ))}
            <Input
              value={inputValue}
              placeholder="Add other activities (comma separated)"
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddActivities();
                }
              }}
              className="w-full"
            />
          </div>
        </div>
      </CardContent>
      <CardFooter className="sticky bottom-0 left-0 w-full bg-card p-3">
        <Button
          onClick={onSubmit}
          disabled={isLoading}
          className="w-full"
          size="lg"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2"></div>
              Generating Plan...
            </>
          ) : (
            "Generate My Trip Plan"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TripForm;
