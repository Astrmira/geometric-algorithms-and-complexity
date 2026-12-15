module

public import EpsNetsAnalysis.Transversals.Lines.Degree

@[expose] public section

namespace EpsNets3D.Transversals.Lines
noncomputable section
open scoped Classical
open Finset

open Prob Real Filter Topology
variable {A E : Type} [Fintype A] [DecidableEq A] [Fintype E] [DecidableEq E]
  {m n k : ℕ} {x y z : ℝ}

namespace Lattice
def half (k : ℕ) := 2^(4*k-1)
def width (k : ℕ) := 2*half k
abbrev Site (k : ℕ) := Fin k × Fin (width k)
abbrev Axis (k : ℕ) := Fin (2^k) × Fin (half k)

theorem width_eq (h : 0 < k) : width k = 2^(4*k) := by
  unfold width half
  rw [mul_comm,←pow_succ,Nat.sub_add_cancel (by omega)]

theorem fits (k : ℕ) : 2^k*k ≤ half k := by
  by_cases h : k=0
  · simp [h]
  have u := Nat.lt_two_pow_self (n:=k)
  apply (Nat.mul_le_mul_left _ u.le).trans
  rw [←pow_add]
  exact Nat.pow_le_pow_right (by decide) (by omega)

def height (j : Axis k) (x : Fin k) := j.1.val*x.val+j.2.val

theorem height_lt (j : Axis k) (x : Fin k) : height j x < width k := by
  have q := (Nat.mul_le_mul j.1.isLt.le x.isLt.le).trans (fits k)
  unfold height width
  omega

def line (j : Axis k) : Finset (Site k) :=
  univ.filter fun p => p.2.val=height j p.1

@[simp] theorem line_mem (j : Axis k) (p : Site k) : p ∈ line j ↔ p.2.val=height j p.1 := by
  simp [line]

theorem size_line (j : Axis k) : (line j).card=k := by
  let f : Fin k → Site k := fun x => (x,⟨height j x,height_lt _ _⟩)
  have u : Function.Injective f := fun _ _ e => congrArg Prod.fst e
  have eq : line j = univ.image f := by
    ext p
    rw [line_mem]
    constructor
    · intro h
      exact mem_image.mpr ⟨p.1,mem_univ _,Prod.ext rfl (Fin.ext h.symm)⟩
    rintro h
    obtain ⟨i,_,rfl⟩ := mem_image.mp h
    rfl
  rw [eq,card_image_of_injective _ u,card_univ,Fintype.card_fin]

theorem one_cross (j l : Axis k) (e : j ≠ l) : (line j ∩ line l).card ≤ 1 := by
  apply card_le_one.mpr
  intro p a q b
  obtain ⟨s,t⟩ := mem_inter.mp a
  obtain ⟨r,v⟩ := mem_inter.mp b
  simp only [line_mem,height] at s t r v
  have u : j.1.val ≠ l.1.val := by
    intro h
    rw [h] at s
    exact e (Prod.ext (Fin.ext h) (Fin.ext (by omega)))
  have g : (j.1.val:ℤ) ≠ l.1.val := by exact_mod_cast u
  have x : (j.1.val:ℤ)*p.1.val+j.2.val = l.1.val*p.1.val+l.2.val := by
    exact_mod_cast (s.symm.trans t)
  have y : (j.1.val:ℤ)*q.1.val+j.2.val = l.1.val*q.1.val+l.2.val := by
    exact_mod_cast (r.symm.trans v)
  have d : p.1.val=q.1.val := by
    have h : (p.1.val:ℤ)=q.1.val :=
      mul_left_cancel₀ (sub_ne_zero.mpr g) (by linarith only [x,y])
    exact_mod_cast h
  rw [d] at s
  exact Prod.ext (Fin.ext d) (Fin.ext (by omega))

theorem slope_cap (p : Site k) : (incident line p).card ≤ 2^k := by
  have u : Set.InjOn (fun j : Axis k => j.1) (incident line p) := by
    intro j h l m a
    have x := (line_mem _ _).mp (mem_filter.mp h).2
    have y := (line_mem _ _).mp (mem_filter.mp m).2
    unfold height at x y
    change j.1=l.1 at a
    rw [a] at x
    exact Prod.ext a (Fin.ext (by omega))
  rw [←card_image_of_injOn u]
  simpa using card_le_univ ((incident line p).image Prod.fst)

theorem regular (k : ℕ) : Regular (line (k:=k)) k (2^k) where
  size := size_line
  pair := one_cross
  cap := slope_cap
  mass := by
    change Fintype.card (Fin k × Fin (width k)) * 2^k ≤ 2*Fintype.card (Fin (2^k) × Fin (half k))*k
    rw [Fintype.card_prod,Fintype.card_prod]
    rw [Fintype.card_fin,Fintype.card_fin,Fintype.card_fin,Fintype.card_fin]
    unfold width
    exact le_of_eq (by ring)
  rich := le_rfl

end Lattice

end
end EpsNets3D.Transversals.Lines
