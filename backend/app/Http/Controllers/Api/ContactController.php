<?php
// app/Http/Controllers/Api/ContactController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:191',
            'email'   => 'required|email',
            'subject' => 'required|string|max:191',
            'message' => 'required|string',
        ]);

        $contact = Contact::create($validated);

        return response()->json([
            'message' => 'Your message has been sent successfully!',
            'contact' => $contact,
        ], 201);
    }

    // Admin - Get all contacts
    public function index(Request $request)
    {
        try {
            // جلب جميع الرسائل مع ترتيب تنازلي
            $contacts = Contact::latest()->paginate($request->get('per_page', 15));
            
            // Log للتصحيح
            Log::info('Contacts fetched successfully', ['total' => $contacts->total()]);
            
            // إرجاع البيانات بالهيكل الصحيح
            return response()->json([
                'data' => $contacts->items(),
                'current_page' => $contacts->currentPage(),
                'last_page' => $contacts->lastPage(),
                'per_page' => $contacts->perPage(),
                'total' => $contacts->total(),
            ]);
            
        } catch (\Exception $e) {
            Log::error('Error fetching contacts: ' . $e->getMessage());
            return response()->json([
                'message' => 'Failed to fetch contacts',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function markRead($id)
    {
        try {
            $contact = Contact::findOrFail($id);
            $contact->update(['is_read' => true]);
            
            return response()->json([
                'message' => 'Message marked as read',
                'contact' => $contact
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to mark message as read',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}