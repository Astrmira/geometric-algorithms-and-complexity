module

public import EpsNetsAnalysis.Transversals.Shell.Chosen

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

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B : J → Branch b} {T : Finset J}
  {d P₀ L N : ℕ} {P : I → Test d} {M W₀ w : ℝ} {Y₁ : ℕ → Finset J}


variable [Fintype I] [DecidableEq I] [DecidableEq J]

def fee (d b P₀ D : ℕ) (M w K K₀ : ℝ) :=
  M*(Adaptive.price d (length b) P₀ (w*D*256) (exp K₀)*Drops.allowance 6 D K)

theorem special (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (p₀ : 0 < D) (a : log X.card ≤ D) (t : 0 ≤ M) (l : 1 ≤ w)
    (k₀ : 0 < K₀) (k₁ : K₀ ≤ K)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (h : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ∀ p ∈ A₀ j,
      Rare X (G j) Y g b (z₀ j) (o j) (a₀ j) ι σ τ K K₀ (times j p) p) :
    TimeGrid.Budget G Y₁ L M (fee d b P₀ D M w K K₀*X.card) := by
  have w₀ : 0 < w := zero_lt_one.trans_le l
  have f (i) (y : i ∈ range L) (j) (u : j ∈ Y₁ i) :
      ∃ k ∈ keys X Y g b ι σ τ K D,
        Chosen X G A₀ Y g b z₀ o a₀ ι σ τ K K₀ k j (2^i/(w*D*256)) :=
    cluster p₀ w₀ (by positivity) (fun x d => ((v i y).place _ u x d).2.1)
      (h i y j u).2 (h i y j u).1
  choose! key d₀ g₀ using f
  have j₀ (k) (i) (u : i ∈ range L) (j) (v : j ∈ Occurrences.assigned (Y₁ i) (key i) k) :
      Chosen X G A₀ Y g b z₀ o a₀ ι σ τ K K₀ k j (2^i/(w*D*256)) := by
    obtain ⟨j₀,rfl⟩ := Occurrences.member.mp v
    exact g₀ _ u _ j₀
  have l₀ : 1 ≤ w*D*256 := one_le_mul_of_one_le_of_one_le
    (one_le_mul_of_one_le_of_one_le l (by exact_mod_cast p₀)) (by norm_num)
  rw [fee,mul_assoc M,mul_assoc (Adaptive.price ..)]
  apply Adaptive.combined (U:=pool X Y g b ι σ τ K) dim _ t l₀
    (one_le_exp_iff.mpr k₀.le) s d₀ _ _ (incidence X Y g b ι σ τ D (k₀.trans_le k₁)
      (Nat.cast_nonneg D) a)
  · exact fun _ _ => (card_filter_le ..).trans m
  · intro k r i u
    exact minimum (fun j z => (j₀ k i u j z).one (by positivity)) (key_in r).2 e k₁
  intro k _ i u
  have sub : Occurrences.assigned (Y₁ i) (key i) k ⊆ Y₁ i := filter_subset ..
  have c := narrow (X':=X) (A':=A₀) (v i u) sub (Subset.refl _)
    (fun _ _ => Subset.refl _) (fun _ m _ z => ((v i u).place _ (sub m) _ z).1)
  exact dense e (by positivity) c (j₀ k i u)

end
end EpsNets3D.Transversals.Shell
