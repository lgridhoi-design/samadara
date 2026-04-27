'use client';

import React, { useState } from "react";
import { 
  Card, CardContent 
} from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/shadcn/ui/badge";
import { 
  Search, Trash2, User, Mail, Phone, Calendar, 
  MoreHorizontal, AlertCircle, RefreshCw
} from "lucide-react";


interface Member {
  id: number;
  memberId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  dob: string | null;
  gender: string | null;
  phoneNumber: string | null;
  isPhoneVerified: boolean;
  avatarUrl: string | null;
  provider: string;
  isProfileComplete: boolean;
  isActive: boolean;
  createdAt: string;
}

interface MembersClientProps {
  initialMembers: Member[];
}

export default function MembersClient({ initialMembers }: MembersClientProps) {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDeleting, setIsDeleting] = useState<number | null>(null);

  const filteredMembers = members.filter((member) => {
    const fullName = `${member.firstName || ""} ${member.lastName || ""}`.toLowerCase();
    const email = member.email.toLowerCase();
    const phone = (member.phoneNumber || "").toLowerCase();
    const query = searchQuery.toLowerCase();
    
    return fullName.includes(query) || email.includes(query) || phone.includes(query);
  });

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this member? This action cannot be undone.")) {
      return;
    }

    setIsDeleting(id);
    try {
      const response = await fetch(`/api/admin/members/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setMembers(members.filter(m => m.id !== id));
      } else {
        const data = await response.json();
        alert(data.error || "Failed to delete member");
      }
    } catch (error) {
      console.error("Error deleting member:", error);
      alert("An error occurred while deleting the member");
    } finally {
      setIsDeleting(null);
    }
  };

  const refreshList = async () => {
    try {
      const response = await fetch('/api/admin/members');
      if (response.ok) {
        const data = await response.json();
        setMembers(data);
      }
    } catch (error) {
      console.error("Error refreshing members:", error);
    }
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
            Manage <span className="text-[#EAB308]">Members.</span>
          </h1>
          <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">
            Overview of all registered users <span className="text-white/40">({members.length} total)</span>
          </p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input 
              placeholder="Search members..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-xs focus:outline-none focus:border-[#EAB308] transition-all placeholder:text-zinc-600"
            />
          </div>
          <button 
            onClick={refreshList}
            className="p-3 bg-[#111] border border-white/5 rounded-2xl hover:border-[#EAB308] transition-all group"
          >
            <RefreshCw size={18} className="text-zinc-400 group-hover:text-[#EAB308] transition-colors" />
          </button>
        </div>
      </header>

      {/* Members Table Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="w-1 h-6 bg-[#EAB308] rounded-full" />
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] italic">Member Directory</h3>
          </div>
        </div>

        <Card className="rounded-[2.5rem] border-white/5 shadow-none bg-[#0a0a0a] overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-[#111]/50 border-b border-white/5">
                <TableRow className="hover:bg-transparent border-none">
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 pl-10">Member</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Contact</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Status</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Joined</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 pr-10 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="py-20 text-center text-zinc-500 text-xs italic uppercase tracking-[0.2em]">
                      {searchQuery ? "No members found matching your search." : "No members registered yet."}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredMembers.map((member) => (
                    <TableRow key={member.id} className="hover:bg-white/[0.02] border-b border-white/5 transition-colors group">
                      <TableCell className="py-6 pl-10">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                            {member.avatarUrl ? (
                              <img src={member.avatarUrl} alt={member.firstName || ""} className="w-full h-full object-cover" />
                            ) : (
                              <User size={18} className="text-zinc-600" />
                            )}
                          </div>
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm font-bold tracking-tight text-white">
                              {member.firstName ? `${member.firstName} ${member.lastName || ""}` : "Anonymous"}
                            </span>
                            <span className="text-[9px] text-[#EAB308] font-black uppercase tracking-widest opacity-60">
                              {member.memberId}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="py-6">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                            <Mail size={12} className="text-zinc-600" />
                            {member.email}
                          </div>
                          {member.phoneNumber && (
                            <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                              <Phone size={12} className="text-zinc-600" />
                              {member.phoneNumber}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="py-6">
                        <div className="flex flex-wrap gap-2">
                          <Badge 
                            className={`text-[8px] font-black rounded-full uppercase tracking-widest px-3 py-1 border-none
                              ${member.isProfileComplete ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                            {member.isProfileComplete ? 'Complete' : 'Incomplete'}
                          </Badge>
                          <Badge 
                            className={`text-[8px] font-black rounded-full uppercase tracking-widest px-3 py-1 border-none
                              ${member.isActive ? 'bg-blue-500/10 text-blue-500' : 'bg-red-500/10 text-red-500'}`}>
                            {member.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="py-6 text-[10px] text-zinc-400 font-medium">
                        {new Date(member.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </TableCell>
                      <TableCell className="py-6 pr-10 text-right">
                        <button 
                          onClick={() => handleDelete(member.id)}
                          disabled={isDeleting === member.id}
                          className="p-2 text-zinc-600 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all disabled:opacity-50"
                          title="Delete Member"
                        >
                          <Trash2 size={16} />
                        </button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
