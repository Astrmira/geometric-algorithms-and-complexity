module

public import EpsNetsAnalysis.Transversals.Proof19.Atoms

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

def row (l : Option F ↪ I) := univ.image l

def table (H : J → Option F ↪ I) (i : I) (e : J) := i ∈ row (H e)

omit [Fintype I] [Field F] in
@[simp] theorem mem_row (r : Option F) : l r ∈ row l :=
  mem_image_of_mem _ (mem_univ _)

omit [Fintype I] [Field F] in
theorem arity (l : Option F ↪ I) : (row l).card = Fintype.card F + 1 := by
  rw [row,card_image_of_injective _ l.injective,card_univ,Fintype.card_option]

omit [Field F] in
theorem row_req (H : J → Option F ↪ I) (e : J) : req (table H) e = row (H e) := by
  ext;simp [table]

/-- 射影直线的有限方向和无穷远方向。 -/
def tag : Option F → F → F × F
  | some r, z => (z,r*z)
  | none, z => (0,z)

def syn (l : Option F ↪ I) (a : I → F) := ∑ r, tag r (a (l r))

def Dual (l : Option F ↪ I) (a : I → F) := InBox (row l) a ∧ syn l a = 0

omit [Fintype F] in
@[simp] theorem tag_zero (r : Option F) : tag r 0 = (0: F × F) := by
  cases r <;> simp [tag]

omit [Fintype I] in
theorem syn_atom (l : Option F ↪ I) (r : Option F) (x : F) :
    syn l (atom (l r) x) = tag r x := by
  rw [syn,sum_eq_single_of_mem r (mem_univ r)]
  · simp [atom]
  intro s _ n
  simp [atom,show l s ≠ l r from fun k => n (l.injective k)]

omit [Fintype I] in
theorem syn_add (l : Option F ↪ I) (a b : I → F) :
    syn l (a+b) = syn l a + syn l b := by
  rw [syn,syn,syn,←sum_add_distrib]
  apply sum_congr rfl
  rintro (_|r) _ <;> simp [tag,mul_add]

omit [Fintype I] in
theorem syn_neg (l : Option F ↪ I) (a : I → F) : syn l (-a) = -syn l a := by
  have h := syn_add l (-a) a
  rw [neg_add_cancel] at h
  apply eq_neg_of_add_eq_zero_left
  rw [←h];simp [syn]

omit [Fintype I] in
theorem dual_zero (l : Option F ↪ I) : Dual l 0 :=
  ⟨fun _ _ => rfl,by simp [syn]⟩

omit [Fintype I] in
theorem Dual.add (p : Dual l a) (q : Dual l b) : Dual l (a+b) := by
  refine ⟨fun i h => ?_,by rw [syn_add,p.2,q.2,zero_add]⟩
  simp [p.1 i h,q.1 i h]

omit [Fintype I] in
theorem Dual.neg (p : Dual l a) : Dual l (-a) :=
  ⟨fun i h => by simp [p.1 i h],by rw [syn_neg,p.2,neg_zero]⟩

end
end EpsNets3D.Transversals.Hard.Code
