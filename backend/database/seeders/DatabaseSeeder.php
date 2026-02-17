<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create Admin (created by developer/system - always approved)
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'approved' => true, // Admin is always approved
        ]);

        // Create sample Instructor (for testing - normally created by admin)
        User::create([
            'name' => 'John Instructor',
            'email' => 'instructor@example.com',
            'password' => Hash::make('password'),
            'role' => 'instructor',
            'approved' => true, // Instructors created by admin are auto-approved
        ]);

        // Create sample Student (for testing - normally self-registers and waits for approval)
        User::create([
            'name' => 'Jane Student',
            'email' => 'student@example.com',
            'password' => Hash::make('password'),
            'role' => 'student',
            'approved' => true, // Approved for testing purposes
        ]);
    }
}
