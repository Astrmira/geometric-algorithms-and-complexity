module

public import EpsNetsAnalysis.NoisyCuts
public import EpsNetsAnalysis.BucketSpread

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


variable {d h D : ℕ} {δ : ℝ} {R : Table} {S : Finset Cell} {E : Finset Label}

/-- 密度、删行和两类错项可以同时由同一对手指定。错添预算无需再乘密度因子。 -/
theorem noisy_density (hh : 1 ≤ h) (pos : 0 < δ) (small : δ ≤ 1)
    (sub : E ⊆ labels d) (hs : S ⊆ cells d) (dense : δ*4^d ≤ S.card)
    (depth : 4*(C h:ℝ) * (lg (1/δ) + 2) ≤ (d:ℝ))
    (del : 4*(K h : ℝ)*E.card ≤ (δ/2)^(4^h)*(labels d).card)
    (neg : 4*(K h : ℝ)*D ≤ (δ/2)^(4^h)*d)
    (err : ∀ q ∈ S, (missed d R q).card ≤ D)
    (add : ∀ q ∈ S, (extra d R q).card ≤ 2^(d/(2*h+1))) :
    Submatrix h d S E R := by
  obtain ⟨k,low,hi⟩ := exists_nat_pow_near (x := 1/δ) (y := (2:ℝ))
    ((le_div_iff₀ pos).mpr (by simpa using small)) (by norm_num)
  have e := lg_mono (by positivity) low
  rw [lg_pow] at e
  have a : 4*C h * (k+1+1) ≤ d := by
    have u : 4*(C h : ℝ)*((k:ℝ)+1+1) ≤ d :=
      (mul_le_mul_of_nonneg_left (by linarith : (k:ℝ)+1+1 ≤ lg (1/δ)+2)
        (by positivity : 0 ≤ 4*(C h:ℝ))).trans depth
    exact_mod_cast u
  have b : 4^d ≤ 2^(k+1)*S.card := by
    have v : 1 ≤ (2:ℝ)^(k+1)*δ := ((div_lt_iff₀ pos).mp hi).le
    have w : (4:ℝ)^d ≤ 2^(k+1)*S.card := by
      linarith only [mul_le_mul_of_nonneg_right v (by positivity : 0 ≤ (4:ℝ)^d),
        mul_le_mul_of_nonneg_left dense (by positivity : 0 ≤ (2:ℝ)^(k+1))]
    exact_mod_cast w
  have v := (le_div_iff₀ pos).mp low
  have w : (2:ℝ)^(k+1)*(δ/2) ≤ 1 := by rw [pow_succ]; linarith
  have u : (2:ℝ)^(4^h*(k+1))*(δ/2)^(4^h) ≤ 1 := by
    rw [Nat.mul_comm,pow_mul,← mul_pow]
    exact pow_le_one₀ (by positivity) w
  have bound {a b : ℕ} (e : 4*(K h : ℝ)*a ≤ (δ/2)^(4^h)*b) :
      4*K h*2^(4^h*(k+1))*a ≤ b := by
    have l : 4*(K h : ℝ)*2^(4^h*(k+1))*a ≤ b := by
      linarith only [mul_le_mul_of_nonneg_left e (by positivity : 0 ≤ (2:ℝ)^(4^h*(k+1))),
        mul_le_mul_of_nonneg_right u (Nat.cast_nonneg b)]
    exact_mod_cast l
  exact noisy_dyadic hh sub hs b a (bound del) (bound neg) err add

def Fits (d : ℕ) (S : Finset Cell) (E : Finset Label) (R : Table) :=
  ∃ (s : ℝ) (x : Label → Plane) (F : Cell → Oval), 0 < s ∧
    (∀ q ∈ S, ∀ i ∈ labels d, i ∉ E → (R q i ↔ (F q).contains (x i))) ∧
    ∀ q ∈ S, s*(F q).b ≤ (F q).a ∧ (F q).a ≤ (2*s)*(F q).b

theorem Submatrix.pull (p : Submatrix h d S E R) (fit : Fits d S E R) :
    OneBucket h (cells h) ∅ := by
  obtain ⟨e,g,_,_,he,hg,eq⟩ := p
  obtain ⟨s,x,F,hs,r,b⟩ := fit
  refine ⟨s,x ∘ g,F ∘ e,hs,?_,fun q hq => b _ (he q hq)⟩
  intro q hq z hz _
  exact (eq q hq z hz).symm.trans (r _ (he q hq) _ (hg z hz).1 (hg z hz).2)

theorem noisy_forbidden :
    ∃ h : ℕ, 1 ≤ h ∧ ∀ {d D : ℕ} {δ : ℝ} {R : Table} {E : Finset Label} {S : Finset Cell},
      0 < δ → δ ≤ 1 → E ⊆ labels d → S ⊆ cells d →
      δ*4^d ≤ S.card → 4*(C h:ℝ) * (lg (1/δ) + 2) ≤ (d:ℝ) →
      4*(K h : ℝ)*E.card ≤ (δ/2)^(4^h)*(labels d).card →
      4*(K h : ℝ)*D ≤ (δ/2)^(4^h)*d →
      (∀ q ∈ S, (missed d R q).card ≤ D) →
      (∀ q ∈ S, (extra d R q).card ≤ 2^(d/(2*h+1))) → ¬ Fits d S E R := by
  obtain ⟨h,hh,no⟩ := forbidden
  have self : Induced h h (cells h) ∅ :=
    ⟨id,id,Set.injOn_id _,Set.injOn_id _,fun _ h => h,fun _ h => ⟨h,notMem_empty _⟩,
      fun _ _ _ _ => Iff.rfl⟩
  refine ⟨h,hh,?_⟩
  intro d D δ R E S pos small sub hs dense dep del neg err add fit
  exact no self ((noisy_density hh pos small sub hs dense dep del neg err add).pull fit)

end
end EpsNets3D.DenseGrid
