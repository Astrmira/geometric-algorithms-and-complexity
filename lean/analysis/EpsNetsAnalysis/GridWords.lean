module

public import EpsNetsAnalysis.BinaryGrid

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid

/-- 横位由低到高，纵位由高到低。拼接不改变后面各切口的横块。 -/
def join (k n : ℕ) (u v : Cell) : Cell :=
  (u.1+2^k*v.1,v.2+2^n*u.2)

def front (k n : ℕ) (x : Cell) : Cell := (x.1%2^k,x.2/2^n)
def back (k n : ℕ) (x : Cell) : Cell := (x.1/2^k,x.2%2^n)

def same (d i : ℕ) (x y : Cell) :=
  x.1/2^i = y.1/2^i ∧ x.2/2^(d-i) = y.2/2^(d-i)

variable {k n : ℕ} {u v x y : Cell}

theorem join_split (k n : ℕ) (x : Cell) : join k n (front k n x) (back k n x) = x := by
  simp [join,front,back,Nat.mod_add_div]

theorem split_join (hu : u ∈ cells k) (hv : v ∈ cells n) :
    front k n (join k n u v) = u ∧ back k n (join k n u v) = v := by
  obtain ⟨h1,_⟩ := mem_cells.mp hu
  obtain ⟨_,h2⟩ := mem_cells.mp hv
  simp [join,front,back,Nat.add_mul_div_left, Nat.mod_eq_of_lt h1,Nat.mod_eq_of_lt h2,
    Nat.div_eq_of_lt h1,Nat.div_eq_of_lt h2]

theorem join_mem (hu : u ∈ cells k) (hv : v ∈ cells n) : join k n u v ∈ cells (k+n) := by
  obtain ⟨h1,h2⟩ := mem_cells.mp hu
  obtain ⟨h3,h4⟩ := mem_cells.mp hv
  simp only [mem_cells,join,pow_add]
  constructor
  · linarith only [h1,Nat.mul_le_mul_left (2^k) (Nat.succ_le_of_lt h3)]
  · linarith only [h4,Nat.mul_le_mul_left (2^n) (Nat.succ_le_of_lt h2)]

theorem parts (hx : x ∈ cells (k+n)) : front k n x ∈ cells k ∧ back k n x ∈ cells n := by
  obtain ⟨h1,h2⟩ := mem_cells.mp hx
  rw [pow_add] at h1 h2
  exact ⟨mem_cells.mpr ⟨Nat.mod_lt _ (by positivity),
      (Nat.div_lt_iff_lt_mul (by positivity)).mpr h2⟩,
    mem_cells.mpr ⟨(Nat.div_lt_iff_lt_mul (by positivity)).mpr (by rwa [Nat.mul_comm]),Nat.mod_lt _ (by positivity)⟩⟩

theorem sum_join (k n : ℕ) (f : Cell → ℕ) :
    ∑ x ∈ cells (k+n), f x = ∑ u ∈ cells k, ∑ v ∈ cells n, f (join k n u v) := by
  rw [← sum_product']
  apply sum_bij' (fun x _ => (front k n x,back k n x)) (fun z _ => join k n z.1 z.2)
  · exact fun _ h => mem_product.mpr (parts h)
  · exact fun _ h => join_mem (mem_product.mp h).1 (mem_product.mp h).2
  · exact fun _ _ => join_split _ _ _
  · intro z h
    obtain ⟨a,b⟩ := split_join (mem_product.mp h).1 (mem_product.mp h).2
    exact Prod.ext a b
  · intro x _
    simp only [join_split]

theorem cells_card (d : ℕ) : (cells d).card = 4^d := by
  simp [cells,← mul_pow]

theorem same_first {x y : Cell} (hx : x ∈ cells n) (hy : y ∈ cells n) :
    same n 0 x y ↔ x.1 = y.1 := by
  simp [same,Nat.div_eq_of_lt (mem_cells.mp hx).2,Nat.div_eq_of_lt (mem_cells.mp hy).2]

theorem same_last {x y : Cell} (hx : x ∈ cells n) (hy : y ∈ cells n) :
    same n n x y ↔ x.2 = y.2 := by
  simp [same,Nat.div_eq_of_lt (mem_cells.mp hx).1,Nat.div_eq_of_lt (mem_cells.mp hy).1]

theorem join_same {i : ℕ} (hi : i ≤ n) (hu : u ∈ cells k) (hv : v ∈ cells k)
    (hx : x ∈ cells n) (hy : y ∈ cells n) :
    same (k+n) (k+i) (join k n u x) (join k n v y) ↔
      u.2 = v.2 ∧ same n i x y := by
  have e : (join k n u x).1/2^k = x.1 := congrArg Prod.fst (split_join hu hx).2
  have f : (join k n v y).1/2^k = y.1 := congrArg Prod.fst (split_join hv hy).2
  have g : (join k n u x).2/2^n = u.2 := congrArg Prod.snd (split_join hu hx).1
  have h : (join k n v y).2/2^n = v.2 := congrArg Prod.snd (split_join hv hy).1
  unfold same
  rw [pow_add (2:ℕ) k i,← Nat.div_div_eq_div_mul,← Nat.div_div_eq_div_mul,e,f,
      show k+n-(k+i) = n-i by omega]
  have eq (a b : Cell) : (join k n a b).2/2^(n-i) = b.2/2^(n-i) + 2^i*a.2 := by
    change (b.2+2^n*a.2)/_ = _
    rw [show (2:ℕ)^n*a.2 = 2^(n-i)*(2^i*a.2) by rw [← Nat.mul_assoc,← pow_add,Nat.sub_add_cancel hi],
      Nat.add_mul_div_left _ _ (by positivity)]
  constructor
  · rintro ⟨l,r⟩
    have q := congrArg (fun z : ℕ => z/2^i) r
    simp only [Nat.div_div_eq_div_mul,← pow_add,Nat.sub_add_cancel hi,g,h] at q
    rw [eq,eq,q] at r
    exact ⟨q,l,Nat.add_right_cancel r⟩
  · rintro ⟨q,l,r⟩
    exact ⟨l,by rw [eq,eq,q,r]⟩

end
end EpsNets3D.DenseGrid
