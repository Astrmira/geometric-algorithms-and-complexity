module

public import EpsNetsAnalysis.Transversals.Progress.Digits
public import EpsNetsAnalysis.Transversals.Progress.Bounds

@[expose] public section
namespace EpsNets3D.Transversals.PrefixGrid
open Radix PrefixBall Saddle
noncomputable section

variable {n q : ℕ} {L A B c e T : ℝ}
abbrev Word (n q : ℕ) := Fin n → Fin q
def inc (i : Fin n) := i.val
def rev (i : Fin n) := n-1-i.val
def Match (h : Fin n) (x y w : Word n q) :=
  (∀ i, i ≤ h → x i = w i) ∧ (∀ i, h ≤ i → y i = w i)

def point (L B c e : ℝ) (h : Fin n) (w : Word n q) :=
  site (weight B c (inc h)/8) (code inc B c (kept inc h w))
    (code rev L e (kept rev h w)) (weight L e (rev h))

def query (L B c e : ℝ) (x y : Word n q) :=
  ball (code inc B c y) (code rev L e x)

def gap (L B c e : ℝ) (h : Fin n) (w x y : Word n q) :=
  power (weight B c (inc h)/8) (code inc B c (kept inc h w))
    (code rev L e (kept rev h w)) (weight L e (rev h)) (code inc B c y) (code rev L e x)

private theorem compare (hn : 2 ≤ n) (hq : 2 ≤ q)
    (hL : L = 16*q) (hA : A = L^n) (hB : B = A^8)
    (hc : c = 1/B^n) (he : e = L/A^3) (hT : T = 1000*A^6)
    (h : Fin n) (w x y : Word n q) :
    gap L B c e h w x y ≠ 0 ∧
      ((query L B c e x y).contains (point L B c e h w) ↔ Match h x y w) := by
  obtain ⟨l,b,big,vr,hr,t⟩ := powers hq hn hL hA
  rw [← hB,← hT] at hr
  rw [← hT] at t
  obtain ⟨pe,uc,vc,ec,rc,tb⟩ := scales l b big he hT
  rw [← hB] at tb
  have pl : 1 < L := by linarith
  have pb : 1 < B := by linarith
  have pB : 0 < B := by linarith
  have pt : 0 < T := by linarith
  have pc : 0 < c := by rw [hc]; positivity
  have I : Function.Injective (@inc n) := fun _ _ h => Fin.ext h
  have R : Function.Injective (@rev n) := by
    intro i j a
    unfold rev at a
    exact Fin.ext (by omega)
  have H : weight B c n = 1 := by
    rw [weight,hc]
    field_simp
  have d0 : e ≤ weight L e (rev h) := by
    simpa [weight] using (mono pl.le pe.le (Nat.zero_le (rev h)))
  have d1 : weight L e (rev h) ≤ A*e := by
    rw [hA]
    exact mono pl.le pe.le (by unfold rev; omega : rev h ≤ n)
  have pd : 0 < weight L e (rev h) := pe.trans_le d0
  have h0 : 0 < weight B c (inc h) := by unfold weight; positivity
  have h1 : weight B c (inc h) ≤ e/100 := by
    have i : weight B c (inc h) * B ≤ 1 := by
      rw [← H]
      have z := mono pb.le pc.le (show inc h + 1 ≤ n from h.isLt)
      simpa [weight,pow_succ,mul_right_comm] using z
    exact le_of_mul_le_mul_right
      (((mul_le_mul_of_nonneg_left tb h0.le).trans i).trans rc) pt
  have xu (z : Word n q) : (code inc B c z)^2 ≤ weight L e (rev h)/100 := by
    have aux := total I pb pc pt hr z n (fun i => i.isLt)
    rw [H] at aux
    have low := le_of_mul_le_mul_right (aux.trans rc) pt
    have up : e ≤ 1/100 := by linarith
    have p := pow_le_pow_left₀ (abs_nonneg _) low 2
    rw [sq_abs] at p
    nlinarith
  have xv (z : Word n q) : (code rev L e z)^2 ≤ weight L e (rev h)/100 := by
    have aux := total R pl pe (by norm_num : (0:ℝ) < 15) vr z n
      (fun i => by unfold rev; omega)
    rw [weight, ← hA] at aux
    have p := pow_le_pow_left₀ (abs_nonneg _) (le_div_iff₀ (by norm_num : (0:ℝ) < 15) |>.mpr aux) 2
    rw [sq_abs] at p
    linarith
  have pref : Agree rev h x w ↔ ∀ i, i ≤ h → x i = w i := by
    have cmp (i : Fin n) : rev h ≤ rev i ↔ i ≤ h := by unfold rev; omega
    simp only [Agree,cmp]
  have matchEq : Match h x y w ↔ Agree rev h x w ∧ Agree inc h y w := by
    rw [pref]
    rfl
  rw [matchEq]
  obtain ⟨pre,notpre⟩ := separate R pl pe le_rfl vr x w h
  obtain ⟨suf,notsuf⟩ := separate I pb pc t hr y w h
  refine test (T:=T) (by exact div_pos h0 (by norm_num)) pd (d1.trans uc)
    (by linarith) (xu (kept inc h w)) (by linarith [xu y]) (xv (kept rev h w))
    t (ec.trans (mul_le_mul_of_nonneg_right (pow_le_pow_left₀ pe.le d0 2) pt.le))
    pre notpre ?_ ?_
  · intro yes
    linarith only [suf yes]
  · intro no
    linarith only [notsuf no]

-- 数位表允许首尾位也取任意值，正文所需的是限制为零的子表。
theorem uniform (hn : 2 ≤ n) (hq : 2 ≤ q) (h : Fin n) (w x y : Word n q) :
    let L : ℝ := 16*q
    let B := (L^n)^8
    let c := 1/B^n
    let e := L/(L^n)^3
    gap L B c e h w x y ≠ 0 ∧
      ((query L B c e x y).contains (point L B c e h w) ↔ Match h x y w) :=
  compare hn hq rfl rfl rfl rfl rfl rfl h w x y

theorem distinct (hn : 2 ≤ n) (hq : 2 ≤ q) :
    let L : ℝ := 16*q
    let B := (L^n)^8
    let c := 1/B^n
    let e := L/(L^n)^3
    Function.Injective (fun z : Fin n × Word n q => point L B c e z.1 z.2) := by
  intro L B c e
  rintro ⟨h,w⟩ ⟨k,z⟩ eq
  change point L B c e h w = point L B c e k z at eq
  have l : 1 < L := by
    have a : (2:ℝ) ≤ q := by exact_mod_cast hq
    unfold L
    linarith
  have b : 1 < B := one_lt_pow₀ (one_lt_pow₀ l (by omega : n ≠ 0)) (by decide)
  have bb : 0 < B := by linarith
  have pc : 0 < c := by unfold c; positivity
  have hh : (weight B c h.val / 8)^2 = (weight B c k.val / 8)^2 :=
    congrArg (fun v => v.2.2) eq
  have hz : h = k := by
    have x : 0 < weight B c h.val := by unfold weight; positivity
    have y : 0 < weight B c k.val := by unfold weight; positivity
    have u : weight B c h.val = weight B c k.val := by nlinarith
    exact Fin.ext ((pow_right_strictMono₀ b).injective (mul_right_cancel₀ pc.ne' u))
  subst k
  have hit : (query L B c e w w).contains (point L B c e h w) :=
    (uniform hn hq h w w w).2.mpr ⟨fun _ _ => rfl,fun _ _ => rfl⟩
  rw [eq] at hit
  have m := (uniform hn hq h z w w).2.mp hit
  have same : w = z := by
    funext i
    exact (le_total i h).elim (m.1 i) (m.2 i)
  rw [same]

end
end EpsNets3D.Transversals.PrefixGrid
