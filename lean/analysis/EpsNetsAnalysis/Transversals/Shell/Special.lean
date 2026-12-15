module

public import EpsNetsAnalysis.Transversals.Shell.Keys
public import EpsNetsAnalysis.Transversals.Adaptive.Grouped

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {K W h L₀ : ℝ}

variable {k : Key} {K₀ : ℝ}


def parent (X : Finset I) (Y : I → ℝ) (b : ℕ) (ι : ℤ) (σ : Bool) (k : Key) :=
  Adaptive.bucket X (row σ (rough b ι) Y k.1) k.2.1

def fineId (b : ℕ) (ι : ℤ) (σ : Bool) (k : Key) (a : ℝ) :=
  label σ (deep b ι k.1) a

def upper (T : Finset I) (Y : I → ℝ) (b : ℕ) (ι : ℤ) (σ : Bool) (k : Key) (l : ℤ) :=
  T.filter fun p => l < fineId b ι σ k (Y p)

def merit (Y g : I → ℝ) (b : ℕ) (ι : ℤ) (σ : Bool) (k : Key) (l : ℤ) (x : I) :=
  score b (g x) (Y x) (edge σ (deep b ι k.1) l)

structure Special (X S : Finset I) (Y g : I → ℝ) (b : ℕ) (ξ : ℤ)
    (t a : ℝ) (ι : ℤ) (σ τ : Bool) (K K₀ : ℝ) (k : Key) (p : I) : Prop
    extends Aligned X S Y g b ξ t a ι σ τ k.1 p where
  active : p ∈ pool X Y g b ι σ τ K k
  quiet : ¬small X Y σ (rough b ι) (deep b ι) K₀ a k.1

theorem in_parent (v : p ∈ pool X Y g b ι σ τ K k) :
    p ∈ parent X Y b ι σ k := by
  obtain ⟨a,c,_⟩ := pool_in.mp v
  exact mem_filter.mpr ⟨a,congrArg (fun s : Key => s.2.1) c⟩

theorem mates (v : p ∈ pool X Y g b ι σ τ K k) (u : q ∈ pool X Y g b ι σ τ K k) :
    thin τ g k.1 p=thin τ g k.1 q :=
  congrArg (fun s : Key => s.2.2) ((pool_in.mp v).2.1.trans (pool_in.mp u).2.1.symm)

theorem Special.large (v : Special X S Y g b ξ t a ι σ τ K K₀ k p) :
    ((parent X Y b ι σ k).card:ℝ) ≤ exp K₀*
      (Adaptive.bucket (parent X Y b ι σ k) (row σ (deep b ι) Y k.1)
        (fineId b ι σ k a)).card := by
  have e : k.2.1 = label σ (rough b ι k.1) a :=
    (mem_filter.mp (in_parent v.active)).2.symm.trans v.vert
  have y : parent X Y b ι σ k = block X Y σ (rough b ι k.1) a := by
    unfold parent;rw [e];rfl
  rw [y]
  apply le_trans (not_lt.mp v.quiet)
  apply mul_le_mul_of_nonneg_left _ (exp_pos _).le
  have r : deep b ι k.1 ≤ rough b ι k.1 := by
    unfold deep rough;have := stretch b k.1;omega
  apply Nat.cast_le.mpr (card_le_card _)
  intro x h
  exact mem_filter.mpr ⟨along X Y σ a r h,(member.mp h).2⟩

theorem Special.higher (v : Special X S Y g b ξ t a ι σ τ K K₀ k p) (l : K₀ ≤ K) :
    fineId b ι σ k a < fineId b ι σ k (Y p) := by
  apply (increasing σ _ v.above.le).lt_of_ne
  intro m
  have h := (pool_in.mp v.active).2.2
  unfold event small at h
  rw [coincide X Y v.vert,coincide X Y m.symm] at h
  exact v.quiet (lt_of_le_of_lt (mul_le_mul_of_nonneg_right
    (exp_le_exp.mpr l) (Nat.cast_nonneg _)) h)

end
end EpsNets3D.Transversals.Shell
