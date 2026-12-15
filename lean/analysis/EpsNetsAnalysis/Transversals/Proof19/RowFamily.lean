module

public import EpsNetsAnalysis.Transversals.Proof19.SparseDraw

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}
variable [Field F] [Fintype F] {H : J → Option F ↪ I}

omit [Field F] [Fintype I] [Fintype J] in
theorem solvable (H : J → Option F ↪ I) : Solvable (table H) :=
  fun e => ⟨H e none,mem_row _⟩

omit [Field F] [Fintype I] in
theorem row_mem {l : Option F ↪ I} {i : I} : i ∈ row l ↔ ∃ r, l r = i := by
  simp [row]

omit [Field F] [Fintype I] [Fintype J] in
theorem in_scope {A : Finset J} {e : J} {i : I} (h : e ∈ A) (v : i ∈ row (H e)) :
    i ∈ scope H A := mem_biUnion.mpr ⟨e,h,v⟩

omit [Field F] in
theorem order_edge (a : k = Fintype.card F + 1) (e : Edge n k) :
    ∃ l : Option F ↪ Fin n, row l = e.val := by
  let z := Fintype.equivOfCardEq (α:=Option F) (β:=↥e.val)
    (by rw [Fintype.card_option,Fintype.card_coe,edge_size,a])
  let l : Option F ↪ Fin n := z.toEmbedding.trans (Function.Embedding.subtype (· ∈ e.val))
  refine ⟨l,?_⟩
  ext i
  constructor
  · intro h
    obtain ⟨r,rfl⟩ := row_mem.mp h
    exact (z r).property
  intro h
  exact row_mem.mpr ⟨z.symm ⟨i,h⟩,
    congrArg Subtype.val (z.apply_symm_apply ⟨i,h⟩)⟩

omit [Field F] in
theorem large_opt {f : Draw n k m} {T : Fin m → Option F ↪ Fin n}
    (h : ¬Omitted d f) (u : ∀ e, row (T e) = (f e).val) :
    d*n < n + d*opt (table T) := by
  obtain ⟨S,g,k⟩ := (solvable T).attains
  have a : d*Sᶜ.card < n := by
    by_contra! w
    refine h ⟨Sᶜ,w,fun e t => ?_⟩
    obtain ⟨i,r,v⟩ := g e
    exact mem_compl.mp (t (u e ▸ (show i ∈ row (T e) from v))) r
  rw [card_compl,Fintype.card_fin,k,Nat.mul_sub] at a
  omega

omit [Field F] in
theorem expands {f : Draw n k (m*n)} {T : Fin (m*n) → Option F ↪ Fin n}
    (k0 : 3 ≤ k) (m0 : 0 < m) (t : k = Fintype.card F+1)
    (l : k*(2*τ)*allowance k m ^ 4 ≤ n) (h : ¬Crowded τ f)
    (p : ∀ e, row (T e) = (f e).val) : Expands T τ := by
  intro A b
  rw [←t]
  by_contra! g
  have w : 0 < A.card := Nat.pos_of_ne_zero fun u => by simp [u] at g
  obtain ⟨j,r⟩ := Nat.exists_eq_succ_of_ne_zero w.ne'
  have a := (sizes k0 A.card).2.1.trans (room (by omega) m0 l b)
  obtain ⟨S,u,_,v⟩ := exists_subsuperset_card_eq (subset_univ _)
    (radius_of_lt g) (by simpa using a)
  refine h ⟨j,mem_range.mpr (by omega),A,mem_powersetCard.mpr ⟨subset_univ _,r⟩,
    S,mem_powersetCard.mpr ⟨subset_univ _,by rw [r] at v;exact v⟩,fun e k => ?_⟩
  rw [←p e]
  exact fun _ y => u (in_scope k y)

end
end EpsNets3D.Transversals.Hard.Sample
