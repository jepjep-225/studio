'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { violationSchema } from '@/lib/schemas';
import type { Student } from '@/lib/types';
import { getAISuggestions, submitViolation } from '@/lib/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Sparkles, Loader2, User, ClipboardPenLine, Tag } from 'lucide-react';
import { Badge } from '../ui/badge';

type ViolationFormData = z.infer<typeof violationSchema>;

interface ViolationFormProps {
  students: Student[];
  categories: string[];
}

export function ViolationForm({ students, categories }: ViolationFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [suggestedCategories, setSuggestedCategories] = React.useState<string[]>([]);

  const form = useForm<ViolationFormData>({
    resolver: zodResolver(violationSchema),
    defaultValues: {
      studentId: '',
      category: '',
      notes: '',
    },
  });
  
  const officerNotes = form.watch('notes');

  async function onSubmit(data: ViolationFormData) {
    setIsSubmitting(true);
    const result = await submitViolation(data);
    if (result.message.includes('success')) {
      toast({
        title: 'Success!',
        description: result.message,
      });
      router.push(`/students/${data.studentId}`);
    } else {
      toast({
        title: 'Error',
        description: result.message,
        variant: 'destructive',
      });
    }
    setIsSubmitting(false);
  }

  const handleGenerate = async () => {
    if (!officerNotes || officerNotes.length < 10) {
      toast({
        title: "More details needed",
        description: "Please enter at least 10 characters in the notes before using AI suggestions.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    setSuggestedCategories([]);
    const result = await getAISuggestions({ officerNotes });
    if (result.error) {
        toast({ title: "AI Error", description: result.error, variant: 'destructive' });
    } else {
        if (result.formalDescription) {
            form.setValue('notes', result.formalDescription, { shouldValidate: true });
        }
        if (result.suggestedCategories) {
            setSuggestedCategories(result.suggestedCategories);
        }
    }
    setIsGenerating(false);
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="studentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Student
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a student" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {students.map(student => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.name} ({student.id})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <ClipboardPenLine className="h-4 w-4" />
                    Officer Notes
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the incident in detail..."
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Provide a clear, factual account of the violation.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="space-y-2">
                <Button type="button" variant="outline" size="sm" onClick={handleGenerate} disabled={isGenerating}>
                    {isGenerating ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Use AI to formalize notes & suggest category
                </Button>
                 {suggestedCategories.length > 0 && (
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-sm text-muted-foreground">AI Suggestions:</span>
                    {suggestedCategories.map(cat => (
                      <Badge 
                        key={cat} 
                        variant="outline"
                        className="cursor-pointer hover:bg-accent"
                        onClick={() => form.setValue('category', cat, { shouldValidate: true })}
                      >
                        {cat}
                      </Badge>
                    ))}
                  </div>
                )}
            </div>

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Violation Category
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Report
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
