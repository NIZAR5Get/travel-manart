<?php
// app/Http/Controllers/Api/TripController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Trip;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class TripController extends Controller
{
    // ─── Public ──────────────────────────────────────────────

    public function index(Request $request)
    {
        $query = Trip::active();

        if ($search = $request->get('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('country', 'like', "%{$search}%")
                  ->orWhere('city', 'like', "%{$search}%");
            });
        }

        if ($country = $request->get('country')) {
            $query->where('country', $country);
        }
        if ($category = $request->get('category')) {
            $query->where('category', $category);
        }
        if ($minPrice = $request->get('min_price')) {
            $query->where('price', '>=', $minPrice);
        }
        if ($maxPrice = $request->get('max_price')) {
            $query->where('price', '<=', $maxPrice);
        }
        if ($duration = $request->get('duration')) {
            $query->where('duration_days', '<=', $duration);
        }
        if ($request->get('featured')) {
            $query->featured();
        }

        $sortBy = $request->get('sort_by', 'created_at');
        $sortDir = $request->get('sort_dir', 'desc');
        $allowedSorts = ['price', 'rating', 'duration_days', 'created_at'];
        if (in_array($sortBy, $allowedSorts)) {
            $query->orderBy($sortBy, $sortDir);
        }

        $trips = $query->paginate($request->get('per_page', 12));
        return response()->json($trips);
    }

    public function show($slug)
    {
        $trip = Trip::where('slug', $slug)->active()->firstOrFail();
        return response()->json($trip);
    }

    public function featured()
    {
        $trips = Trip::active()->featured()->latest()->take(6)->get();
        return response()->json($trips);
    }

    public function countries()
    {
        $countries = Trip::active()->distinct()->pluck('country')->sort()->values();
        return response()->json($countries);
    }

    public function categories()
    {
        $categories = Trip::active()->distinct()->pluck('category')->sort()->values();
        return response()->json($categories);
    }

    // ─── Admin ────────────────────────────────────────────────

    public function adminIndex(Request $request)
    {
        $trips = Trip::latest()->paginate(15);
        return response()->json($trips);
    }

    public function store(Request $request)
    {
        try {
            // Validation plus flexible
            $rules = [
                'title' => 'required|string|max:191',
                'description' => 'required|string',
                'country' => 'required|string|max:100',
                'city' => 'required|string|max:100',
                'price' => 'required|numeric|min:0',
                'duration_days' => 'required|integer|min:1',
                'max_participants' => 'required|integer|min:1',
                'category' => 'required|string|max:100',
            ];

            $validated = $request->validate($rules);

            // Ajouter les champs optionnels
            $validated['highlights'] = $request->input('highlights', '');
            $validated['difficulty'] = $request->input('difficulty', 'Easy');
            $validated['is_featured'] = $request->input('is_featured', false) ? true : false;
            $validated['is_active'] = $request->input('is_active', true) ? true : false;
            
            // Gérer included et excluded comme JSON
            if ($request->has('included')) {
                $included = $request->input('included');
                if (is_string($included)) {
                    $validated['included'] = array_filter(array_map('trim', explode("\n", $included)));
                } else {
                    $validated['included'] = is_array($included) ? $included : [];
                }
            }
            
            if ($request->has('excluded')) {
                $excluded = $request->input('excluded');
                if (is_string($excluded)) {
                    $validated['excluded'] = array_filter(array_map('trim', explode("\n", $excluded)));
                } else {
                    $validated['excluded'] = is_array($excluded) ? $excluded : [];
                }
            }
            
            // Créer le slug
            $validated['slug'] = Str::slug($validated['title']) . '-' . Str::random(5);

            // Upload image principale
            if ($request->hasFile('image')) {
                $validated['image'] = $request->file('image')->store('trips', 'public');
            }

            // Upload gallery
            if ($request->hasFile('gallery')) {
                $gallery = [];
                foreach ($request->file('gallery') as $img) {
                    $gallery[] = $img->store('trips/gallery', 'public');
                }
                $validated['gallery'] = $gallery;
            }

            $trip = Trip::create($validated);
            return response()->json($trip, 201);
            
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error: ' . $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $trip = Trip::findOrFail($id);

            $rules = [
                'title' => 'sometimes|string|max:191',
                'description' => 'sometimes|string',
                'country' => 'sometimes|string|max:100',
                'city' => 'sometimes|string|max:100',
                'price' => 'sometimes|numeric|min:0',
                'duration_days' => 'sometimes|integer|min:1',
                'max_participants' => 'sometimes|integer|min:1',
                'category' => 'sometimes|string|max:100',
            ];

            $validated = $request->validate($rules);

            if ($request->has('highlights')) {
                $validated['highlights'] = $request->input('highlights');
            }
            if ($request->has('difficulty')) {
                $validated['difficulty'] = $request->input('difficulty');
            }
            if ($request->has('is_featured')) {
                $validated['is_featured'] = $request->input('is_featured') ? true : false;
            }
            if ($request->has('is_active')) {
                $validated['is_active'] = $request->input('is_active') ? true : false;
            }

            if ($request->has('included')) {
                $included = $request->input('included');
                if (is_string($included)) {
                    $validated['included'] = array_filter(array_map('trim', explode("\n", $included)));
                } else {
                    $validated['included'] = is_array($included) ? $included : [];
                }
            }

            if ($request->has('excluded')) {
                $excluded = $request->input('excluded');
                if (is_string($excluded)) {
                    $validated['excluded'] = array_filter(array_map('trim', explode("\n", $excluded)));
                } else {
                    $validated['excluded'] = is_array($excluded) ? $excluded : [];
                }
            }

            if ($request->hasFile('image')) {
                $validated['image'] = $request->file('image')->store('trips', 'public');
            }

            $trip->update($validated);
            return response()->json($trip->fresh());
            
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error: ' . $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $trip = Trip::findOrFail($id);
            $trip->delete();
            return response()->json(['message' => 'Trip deleted successfully']);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error: ' . $e->getMessage()
            ], 500);
        }
    }
}