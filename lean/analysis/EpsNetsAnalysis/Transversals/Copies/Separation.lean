module

public import EpsNetsAnalysis.Transversals.Copies.Grid

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral LiftFive
variable {I J : Type} [Fintype I] {s u : Finset I} {i j : I} {x y : V} {k : ℕ} {δ : ℝ}

variable {A : Rail I} {n r : ℕ} {l m : Fin n}


theorem dominant {a b p q D : ℝ} (e : 4 < D) (h : D ≤ |a|) (z : |b|+2 < D)
    (f : |p| < 1) (g : |q| < 1) : 0 < a*b+(a^2+q-p) := by
  have u := neg_abs_le (a*b)
  rw [abs_mul] at u
  have m := mul_lt_mul_of_pos_left z (show 0 < |a| by linarith)
  have n := mul_le_mul_of_nonneg_left h (abs_nonneg a)
  rw [← pow_two,sq_abs] at n
  linarith only [u,m,n,h,e,(abs_lt.mp f).2,(abs_lt.mp g).1]

variable (G : Grid A n)

def Grid.design (l : Fin n) (s : Finset I) :=
  restore A (centers G.D l) (G.η l) (A.normal s)

@[simp] theorem Grid.on_block (l : Fin n) (s : Finset I) (i : I) :
    G.Q l i (G.design l s)=A.P i (A.normal s) :=
  local_score A _ _ _ _

theorem Grid.away (g : s ∈ A.lines) (d : l ≠ m) (i : I) : 0 < G.Q m i (G.design l s) := by
  have v := A.lean s g
  have f := dominant G.big (G.space d) (G.span s i) (G.tiny l) (G.tiny m)
  have p := mul_pos f v
  have z := (A.contact s g).nonneg i
  unfold ratio at p
  rw [Grid.Q,Grid.design,score]
  rw [add_mul,mul_assoc,add_mul,div_mul_cancel₀ _ v.ne'] at p
  linarith only [p,z]

def Grid.proj (u : Fin n × I) := G.Q u.1 u.2

def slice (l : Fin n) (s : Finset I) := s.image fun i => (l,i)

omit [Fintype I] in
@[simp] theorem slice_mem : (m,i) ∈ slice l s ↔ m=l ∧ i ∈ s := by
  simp [slice,eq_comm,and_comm]

omit [Fintype I] in
@[simp] theorem slice_size (l : Fin n) (s : Finset I) : (slice l s).card=s.card :=
  card_image_of_injective _ (fun _ _ h => congrArg Prod.snd h)

theorem Grid.contact (g : s ∈ A.lines) (l : Fin n) :
    Touch G.proj (slice l s) (G.design l s) := by
  constructor
  · rintro ⟨m,i⟩
    by_cases e : l=m
    · subst m;rw [Grid.proj,G.on_block];exact (A.contact s g).nonneg i
    exact (G.away g e i).le
  rintro ⟨m,i⟩
  rw [slice_mem,Grid.proj]
  by_cases e : l=m
  · subst m;simp only [G.on_block,true_and,(A.contact s g).hit]
  exact iff_of_false (G.away g e i).ne' (fun t => e t.1.symm)

theorem Grid.full : Full G.proj := by
  let l : Fin n := ⟨0,by have := G.count;omega⟩
  intro x p
  have y := A.full (within A (centers G.D l) (G.η l) x) (fun i => by
    rw [within_eval];exact p (l,i))
  rw [← back A (centers G.D l) (G.η l) x,y]
  simp [restore]

end
end EpsNets3D.Transversals.Copies
