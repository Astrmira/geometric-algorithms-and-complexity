module

public import EpsNetsAnalysis.Transversals.Progress.Encoding

@[expose] public section
namespace EpsNets3D.Transversals.PrefixBits
open Radix Saddle PrefixGrid PrefixEncoding
noncomputable section

variable {n q m : ℕ} {c L B e A : ℝ}

private theorem place {r : ℕ} (hr : B = (r:ℝ)) (hc : Scaled m c) (i : ℕ) :
    Scaled m (weight B c i) := by
  obtain ⟨z,hz⟩ := hc
  refine ⟨(r:ℤ)^i*z,?_⟩
  unfold weight
  push_cast
  rw [hz,hr]
  ring

private theorem integral {r : ℕ} (hr : B = (r:ℝ)) (hc : Scaled m c)
    (p : Fin n → ℕ) (w : Word n q) : Scaled m (Radix.code p B c w) := by
  choose z hz using fun i => place hr hc (p i)
  refine ⟨∑ i, z i*(w i).val,?_⟩
  unfold Radix.code
  rw [Finset.mul_sum]
  push_cast
  refine Finset.sum_congr rfl fun i _ => ?_
  rw [hz]
  ring

private theorem denominator {t : ℕ} (ht : 0 < t) (hn : 2 ≤ n)
    (hL : L = (t:ℝ)) (ha : A = L^n) (hb : B = A^8)
    (hc : c = 1/B^n) (he : e = L/A^3) (hm : m = ((t^n)^8)^n) :
    Scaled m c ∧ Scaled m e := by
  have p : 0 < A := by rw [ha,hL]; positivity
  have eq : (m:ℝ) = B^n := by simp [hm,hb,ha,hL]
  constructor
  · refine ⟨1,?_⟩
    rw [hc,eq,hb]
    push_cast
    field_simp
  · refine ⟨(t:ℤ)*((t:ℤ)^n)^(8*n-3),?_⟩
    push_cast
    rw [eq,he,hb,← hL,← ha,← pow_mul A 8 n]
    have h : A^(8*n-3)*A^3 = A^(8*n) := by
      rw [← pow_add, Nat.sub_add_cancel (show 3 ≤ 8*n by omega)]
    rw [← h]
    field_simp

private theorem bounds (hn : 2 ≤ n) (hq : 2 ≤ q) (hL : L = 16*q) (hA : A = L^n)
    (hB : B = A^8) (hc : c = 1/B^n) (he : e = L/A^3) (h : Fin n) :
    |weight B c (inc h)| ≤ 1 ∧ |weight L e (rev h)| ≤ 1 ∧
    ∀ w : Word n q, |Radix.code inc B c w| ≤ 1 ∧ |Radix.code rev L e w| ≤ 1 := by
  obtain ⟨l,b,big,vr,hr,t⟩ := powers hq hn hL hA
  obtain ⟨pe,uc,_,_,_,tb⟩ := scales l b big he rfl
  rw [← hB] at hr tb
  have pl : 1 < L := by linarith
  have pb : 1 < B := by linarith
  have pB : 0 < B := by linarith
  have pL : 0 < L := by linarith
  have pc : 0 < c := by rw [hc]; positivity
  have I : Function.Injective (@inc n) := fun _ _ u => Fin.ext u
  have R : Function.Injective (@rev n) := by
    intro i j a
    unfold rev at a
    exact Fin.ext (by omega)
  have H : weight B c n = 1 := by
    rw [weight,hc]
    field_simp
  have K : weight L e n ≤ 1 := by rw [weight,← hA]; linarith
  refine ⟨?_,?_,?_⟩
  · rw [abs_of_pos (by unfold weight; positivity),← H]
    exact mono pb.le pc.le h.isLt.le
  · rw [abs_of_pos (by unfold weight; positivity)]
    exact (mono pl.le pe.le (by unfold rev; omega : rev h ≤ n)).trans K
  · intro w
    have u := total I pb pc (by linarith : 0 < 1000*A^6) hr w n (fun i => i.isLt)
    have v := total R pl pe (by norm_num : (0:ℝ) < 15) vr w n (fun i => by unfold rev; omega)
    exact ⟨(le_mul_of_one_le_right (abs_nonneg _) (show 1 ≤ 1000*A^6 by linarith)).trans
      (u.trans H.le),by linarith⟩

def denom (n q : ℕ) := 64*(16*q)^(32*n^2)

-- 对整个表用同一分母。这里直接给出整数界，不依赖对数的取整约定。
theorem precision (hn : 2 ≤ n) (hq : 2 ≤ q) (h : Fin n) (w x y : Word n q) :
    let L : ℝ := 16*q
    let B := (L^n)^8
    let c := 1/B^n
    let e := L/(L^n)^3
    PointFits (denom n q) (point L B c e h w) ∧ BallFits (denom n q) (query L B c e x y) := by
  intro L B c e
  let t := 16*q
  let m := ((t^n)^8)^n
  have hl : L = (t:ℝ) := by simp [L,t]
  have hb : B = (((t^n)^8:ℕ):ℝ) := by simp [B,hl]
  have ht : 0 < t := by unfold t; omega
  have eq : denom n q = 64*m^4 := by
    unfold denom m t
    simp only [← pow_mul]
    ring_nf
  rw [eq]
  obtain ⟨sc,se⟩ := denominator ht hn hl rfl rfl rfl rfl rfl
  obtain ⟨a,d,s⟩ := bounds hn hq rfl rfl rfl rfl rfl h
  exact numerators a (s (kept inc h w)).1 (s (kept rev h w)).2 d (s y).1 (s x).2
    (place hb sc (inc h)) (integral hb sc inc _) (integral hl se rev _)
    (place hl se (rev h)) (integral hb sc inc _) (integral hl se rev _)

end
end EpsNets3D.Transversals.PrefixBits
