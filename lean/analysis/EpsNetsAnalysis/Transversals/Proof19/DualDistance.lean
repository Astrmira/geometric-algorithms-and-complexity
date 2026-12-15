module

public import EpsNetsAnalysis.Transversals.Proof19.Syndrome

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

omit [Fintype F] in
theorem distinct_tags {r s : Option F} {x y : F} (h : r ≠ s)
    (v : tag r x + tag s y = 0) : x = 0 ∧ y = 0 := by
  rcases r with _|r <;> rcases s with _|s <;> simp [tag,Prod.ext_iff] at h v
  · exact ⟨by simpa [v.1] using v.2,v.1⟩
  · exact ⟨v.1,by simpa [v.1] using v.2⟩
  have k : (r-s)*x = 0 := by linear_combination v.2-s*v.1
  have u := (mul_eq_zero.mp k).resolve_left (sub_ne_zero.mpr h)
  exact ⟨u,by simpa [u] using v.1⟩

omit [Fintype F] in
theorem two_atoms (h : i ≠ j) (d : nz a ⊆ {i,j}) :
    a = atom i (a i) + atom j (a j) := by
  ext x
  by_cases k : x = i
  · simp [atom,k,h]
  by_cases v : x = j
  · simp [atom,v,h.symm]
  have r : a x = 0 := by
    by_contra w
    have := d (mem_nz.mpr w)
    simp [k,v] at this
  simp [atom,k,v,r]

theorem dual_distance (p : Dual l a) (h : a ≠ 0) : 3 ≤ wt a := by
  by_contra! u
  have n : 2 ≤ (row l).card := by rw [arity];have := Fintype.card_pos (α:=F);omega
  obtain ⟨S,t,b,r⟩ := exists_subsuperset_card_eq (box_le p.1) (Nat.le_of_lt_succ u) n
  obtain ⟨x,y,g,rfl⟩ := card_eq_two.mp r
  obtain ⟨i,_,rfl⟩ := mem_image.mp (b (mem_insert_self x {y}))
  obtain ⟨j,_,rfl⟩ := mem_image.mp (b (mem_insert_of_mem (mem_singleton_self y)))
  have k := two_atoms g t
  have v := p.2
  rw [k,syn_add,syn_atom,syn_atom] at v
  obtain ⟨w,z⟩ := distinct_tags (fun c => g (congrArg l c)) v
  apply h
  rw [k,w,z];ext;simp [atom]

end
end EpsNets3D.Transversals.Hard.Code
