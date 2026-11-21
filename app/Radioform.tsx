import {
    Field,
    FieldContent,
    FieldDescription,
    FieldLabel,
    FieldTitle,
  } from "@/components/ui/field"
  import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
  
  export function RadioGroupChoiceCard() {
    return (
      <RadioGroup  defaultValue="plus" className=" text-yellow-400 max-w-sm my-4">
        <FieldLabel htmlFor="plus-plan">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Footbal Team</FieldTitle>
              <FieldDescription className="text-blue-600 font-bold">
                My favorite football team is Barcelona 
              </FieldDescription>
            </FieldContent>
            <RadioGroupItem value="plus" id="plus-plan" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="pro-plan">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Game</FieldTitle>
              <FieldDescription className="text-blue-600 font-bold">My favorite game is Call of duty</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="pro" id="pro-plan" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="enterprise-plan">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Movie</FieldTitle>
              <FieldDescription className="text-blue-600 font-bold">
                My favorite movie is John Wick
              </FieldDescription>
            </FieldContent>
            <RadioGroupItem value="enterprise" id="enterprise-plan" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    )
  }
  