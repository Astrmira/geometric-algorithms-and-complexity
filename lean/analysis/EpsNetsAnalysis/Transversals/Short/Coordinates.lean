module

public import EpsNetsAnalysis.Transversals.Short.Signs
public import EpsNetsAnalysis.Transversals.Congruent.Bits

@[expose] public section

namespace EpsNets3D.Transversals.Short
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Grid
variable {d i s t x : ℕ} {r : Label} {z : Cell}

open UnitBall (Point sqDist scale dist_scale Integral IntegerPoint box)

def factor (d : ℕ) := 4096*(E d)^2*U d d
def point (d : ℕ) (r : Label) : Point :=
  let a := θ d r.1
  (bits (B d) d (corner d r).1 + a*m d r,
   lam d*a^2*T d (corner d r).2,lam d*a^2)
def center (d : ℕ) (z : Cell) : Point :=
  (bits (B d) d z.1,(T d z.2:ℝ)/lam d,-(T d z.2:ℝ)^2/(2*lam d))
def radius2 (p : Point) := p.2.1^2+p.2.2^2
def site (d : ℕ) (r : Label) := scale (factor d) (point d r)
def query (d : ℕ) (z : Cell) := scale (factor d) (center d z)

theorem factor_pos (d : ℕ) : (0:ℝ) < factor d := by
  have a := E_pos d
  have b := U_pos d d
  unfold factor
  push_cast
  positivity

theorem power_id {a l : ℝ} (p : 0 < a) (q : 0 < l) (A X T W M : ℝ) :
    (T/l)^2+(-T^2/(2*l))^2 -
      ((A+a*M-X)^2+(l*a^2*W-T/l)^2+(l*a^2- -T^2/(2*l))^2) =
      a^2*(W^2-(T-W)^2-(M-(X-A)/a)^2 - l^2*a^2*(W^2+1)) := by
  field_simp
  ring

theorem strength (d : ℕ) (z : Cell) (r : Label) :
    radius2 (query d z) - sqDist (site d r) (query d z) =
    ((factor d:ℝ) * θ d r.1)^2 * disc d z r := by
  have eq : radius2 (query d z) = (factor d:ℝ)^2 * radius2 (center d z) := by
    simp only [query,scale,radius2,mul_pow,mul_add]
  rw [eq,site,query,dist_scale,←mul_sub,mul_pow,mul_assoc]
  exact congrArg ((factor d:ℝ)^2 * ·) (power_id (θ_pos d r.1) (lam_pos d) _ _ _ _ _)

theorem center_eval (d : ℕ) (z : Cell) :
    query d z = ((factor d:ℝ)*bits (B d) d z.1,
      4096*(E d:ℝ)^2*(U d d:ℝ)^2*T d z.2,
      -(2048*(E d:ℝ)^2*(U d d:ℝ)^2*(T d z.2:ℝ)^2)) := by
  have h := U_pos d d
  simp only [query,center,scale,factor,Nat.cast_mul,Nat.cast_pow,Nat.cast_ofNat,lam,
    Prod.mk.injEq,true_and]
  constructor <;> field_simp <;> ring

theorem point_eval (d : ℕ) (r : Label) :
    site d r = ((factor d:ℝ)*bits (B d) d (corner d r).1 +
      U d d*(U d r.1:ℝ)*numerator (E d) (T d (corner d r).2) (V d r.1),
      16*(U d r.1:ℝ)^2*T d (corner d r).2,
      16*(U d r.1:ℝ)^2) := by
  have h := U_pos d d
  have p := E_pos d
  simp only [site,point,scale,factor,Nat.cast_mul,Nat.cast_pow,Nat.cast_ofNat,lam,θ,m,offset,
    Prod.mk.injEq]
  refine ⟨?_,?_,?_⟩ <;> field_simp <;> ring

theorem point_integer (d : ℕ) (r : Label) : IntegerPoint (site d r) := by
  rw [point_eval]
  unfold IntegerPoint Integral
  simp only
  refine ⟨⟨(factor d:ℤ)*bits (B d) d (corner d r).1 +
    U d d*(U d r.1:ℤ)*numerator (E d) (T d (corner d r).2) (V d r.1),?_⟩,
    ⟨16*(U d r.1:ℤ)^2*T d (corner d r).2,?_⟩,⟨16*(U d r.1:ℤ)^2,?_⟩⟩ <;> push_cast <;> rfl

theorem center_integer (d : ℕ) (z : Cell) : IntegerPoint (query d z) := by
  rw [center_eval]
  exact ⟨(Integral.nat _).mul (Integral.nat _),⟨4096*(E d:ℤ)^2*(U d d:ℤ)^2*T d z.2,by push_cast;rfl⟩,
    ⟨-(2048*(E d:ℤ)^2*(U d d:ℤ)^2*(T d z.2:ℤ)^2),by push_cast;rfl⟩⟩

end
end EpsNets3D.Transversals.Short
