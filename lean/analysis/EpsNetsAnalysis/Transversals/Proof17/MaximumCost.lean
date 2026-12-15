module

public import EpsNetsAnalysis.Transversals.Proof17.LowerFaces

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Peel
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

def M (n z : ℝ) := z*(z+1)*n - 2/3*z*(z+1)*(z+2)
def F (b : Selector v) (k : ℕ) := ∑ t ∈ range k, facets b id t

theorem M_value (h : k+1 ≤ m) :
    (∑ t ∈ range k, (cap m t:ℝ)) = M m k := by
  induction k with
  | zero => simp [M]
  | succ k ih =>
    rw [sum_range_succ,ih (by omega),cap_real m _ h,Nat.cast_succ]
    unfold M;ring

theorem F_upper (g : General v univ) (b : Selector v) (t : 2*k+2 ≤ Fintype.card A) :
    F b k ≤ M (Fintype.card A) k := by
  rcases k with _|k
  · simp [F,M]
  have y := Prefix.shallow.loss_nn g b (r:=k) (by omega)
  rw [loss,sum_sub_distrib,M_value (by omega)] at y
  exact sub_nonneg.mp y

def potential (b : Selector v) (k : ℕ) :=
  F b k + M (Fintype.card A) k / 2 - k * (Fintype.card A:ℝ)*((Fintype.card A:ℝ)-1)/2

theorem growth (g : General v univ) (b : Selector v) (t : 2*m+2 ≤ Fintype.card A)
    (p : k ≤ m) (h : ∀ a c : A, a ≠ c → Exposed v a c k) :
    potential b k ≤ potential b m := by
  induction m,p using Nat.le_induction with
  | base => exact le_rfl
  | succ m u ih =>
    refine (ih (by omega)).trans ?_
    have e := all_cost g b (r:=m) (by omega) (fun i j n => more (h i j n) u)
    rw [cap_real _ _ (by omega)] at e
    rw [potential,potential,F,F,sum_range_succ,Nat.cast_succ]
    unfold M
    linarith only [e]

theorem limit_cost (g : General v univ) (b : Selector v) (t : 2*m+2 ≤ Fintype.card A)
    (y : 5*k < Fintype.card A) (p : k ≤ m)
    (h : ∀ a c : A, a ≠ c → Exposed v a c k) :
    let N : ℝ := Fintype.card A
    let j : ℝ := k
    let l : ℝ := m
    2/3*j^3-10*j^2 + M N j/2 - j*N*(N-1)/2 ≤ 3/2*M N l - l*N*(N-1)/2 := by
  have u : 2/3*(k:ℝ)^3 - 10*(k:ℝ)^2 ≤ F b k := lower_faces g b y
  have z := growth g b t p h
  unfold potential at z
  dsimp
  linarith only [z,u,F_upper g b t]

end
end EpsNets3D.Transversals.Records.PairDepth
